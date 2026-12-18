require "rails_helper"

RSpec.describe "Connexion avec Google (VS-08)", type: :request do
  let(:callback_path) { "/api/users/auth/google_oauth2/callback" }
  let(:google_auth) do
    OmniAuth::AuthHash.new(
      provider: "google_oauth2",
      uid: "g-123",
      info: { email: "marie@exemple.fr", first_name: "Marie", email_verified: true }
    )
  end

  before { OmniAuth.config.test_mode = true }

  after do
    OmniAuth.config.mock_auth[:google_oauth2] = nil
    OmniAuth.config.test_mode = false
  end

  it "crée le compte, connecte l'utilisateur et le ramène à l'accueil" do
    OmniAuth.config.mock_auth[:google_oauth2] = google_auth

    expect { get callback_path }.to change(User, :count).by(1)

    expect(response).to redirect_to("/")
    follow_redirect!
    expect(response.body).to include("marie@exemple.fr")
  end

  it "rattache Google au compte e-mail existant au lieu d'en créer un second" do
    existing = create(:user, email: "marie@exemple.fr")
    OmniAuth.config.mock_auth[:google_oauth2] = google_auth

    expect { get callback_path }.not_to change(User, :count)

    expect(existing.reload.uid).to eq("g-123")
  end

  it "ne connecte pas une adresse que Google n'a pas vérifiée" do
    google_auth.info.email_verified = false
    OmniAuth.config.mock_auth[:google_oauth2] = google_auth

    expect { get callback_path }.not_to change(User, :count)

    expect(response).to redirect_to("/connexion?erreur=google_impossible")
  end

  it "explique que la connexion a été annulée si l'utilisateur refuse" do
    OmniAuth.config.mock_auth[:google_oauth2] = :access_denied

    get callback_path

    expect(response).to redirect_to("/connexion?erreur=google_annule")
  end
end
