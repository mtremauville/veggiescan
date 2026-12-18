require "rails_helper"

RSpec.describe User, type: :model do
  describe "validations" do
    it "accepte un utilisateur complet" do
      expect(build(:user)).to be_valid
    end

    it "exige un e-mail valide" do
      expect(build(:user, email: "")).not_to be_valid
      expect(build(:user, email: "pas-un-email")).not_to be_valid
    end

    it "refuse un e-mail déjà pris, sans tenir compte de la casse" do
      create(:user, email: "marie@exemple.fr")

      expect(build(:user, email: "MARIE@exemple.fr")).not_to be_valid
    end

    it "exige un mot de passe de 12 caractères ou plus" do
      expect(build(:user, password: "a" * 11)).not_to be_valid
      expect(build(:user, password: "a" * 12)).to be_valid
    end

    it "exige l'acceptation des conditions à la création" do
      expect(build(:user, accept_terms: false)).not_to be_valid
      expect(build(:user, accept_terms: nil)).not_to be_valid
    end
  end

  it "enregistre la date d'acceptation des conditions" do
    expect(create(:user).terms_accepted_at).to be_within(5.seconds).of(Time.current)
  end

  it "est un utilisateur simple, ni invité ni admin, par défaut" do
    user = build(:user)

    expect(user).to be_user
    expect(user).not_to be_guest
    expect(build(:user, :admin)).to be_admin
  end

  describe "#public_attributes" do
    it "ne contient que ce que React a le droit de voir" do
      expect(build(:user).public_attributes.keys).to match_array(%w[ id email first_name guest role ])
    end
  end

  describe ".guest_account" do
    it "crée le compte invité une seule fois" do
      expect { 2.times { described_class.guest_account } }.to change(described_class, :count).by(1)
      expect(described_class.guest_account).to be_guest
    end
  end

  describe "verrouillage (VS-12)" do
    it "verrouille le compte après 10 échecs et envoie un e-mail de déblocage" do
      user = create(:user)

      expect { 10.times { user.valid_for_authentication? { false } } }
        .to change { ActionMailer::Base.deliveries.size }.by(1)
      expect(user.reload).to be_access_locked
    end
  end

  describe ".from_omniauth (VS-08)" do
    let(:auth) do
      OmniAuth::AuthHash.new(
        provider: "google_oauth2",
        uid: "g-123",
        info: { email: "Marie@Exemple.fr", first_name: "Marie", email_verified: true }
      )
    end

    it "crée un compte Google" do
      user = nil

      expect { user = described_class.from_omniauth(auth) }.to change(described_class, :count).by(1)
      expect(user).to have_attributes(email: "marie@exemple.fr", first_name: "Marie", provider: "google_oauth2", uid: "g-123")
      expect(user.terms_accepted_at).to be_present
    end

    it "rattache Google au compte existant qui a la même adresse" do
      existing = create(:user, email: "marie@exemple.fr")

      expect { described_class.from_omniauth(auth) }.not_to change(described_class, :count)
      expect(existing.reload).to have_attributes(provider: "google_oauth2", uid: "g-123")
    end

    it "retrouve un compte déjà rattaché" do
      first = described_class.from_omniauth(auth)

      expect(described_class.from_omniauth(auth)).to eq(first)
    end

    it "refuse une adresse que Google n'a pas vérifiée" do
      auth.info.email_verified = false

      expect(described_class.from_omniauth(auth)).not_to be_persisted
    end
  end
end
