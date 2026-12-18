require "rails_helper"

RSpec.describe "Inscription (VS-07)", type: :request do
  let(:attributes) do
    { email: "marie@exemple.fr", password: "un-mot-de-passe-solide", first_name: "Marie", accept_terms: true }
  end

  def sign_up(overrides = {})
    post "/api/users", params: { user: attributes.merge(overrides) }, as: :json
  end

  it "crée le compte, connecte l'utilisateur et renvoie son profil" do
    expect { sign_up }.to change(User, :count).by(1)

    expect(response).to have_http_status(:created)
    expect(response.parsed_body["user"]).to include("email" => "marie@exemple.fr", "first_name" => "Marie", "guest" => false)
    expect(response.parsed_body["csrf_token"]).to be_present

    get root_path
    expect(response.body).to include("marie@exemple.fr")
  end

  it "enregistre la date d'acceptation des conditions" do
    sign_up

    expect(User.last.terms_accepted_at).to be_within(5.seconds).of(Time.current)
  end

  it "refuse un e-mail déjà utilisé et invite à se connecter" do
    create(:user, email: "marie@exemple.fr")

    expect { sign_up }.not_to change(User, :count)

    expect(response).to have_http_status(422)
    expect(response.parsed_body.dig("errors", "email").first).to include("Connecte-toi")
  end

  it "refuse un mot de passe de moins de 12 caractères" do
    sign_up(password: "trop-court")

    expect(response).to have_http_status(422)
    expect(response.parsed_body["errors"]).to have_key("password")
  end

  it "exige l'acceptation des conditions" do
    sign_up(accept_terms: false)

    expect(response).to have_http_status(422)
    expect(response.parsed_body["errors"]).to have_key("accept_terms")
  end
end
