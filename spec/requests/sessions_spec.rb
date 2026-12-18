require "rails_helper"

RSpec.describe "Connexion et déconnexion (VS-09)", type: :request do
  let!(:user) { create(:user, email: "marie@exemple.fr", password: "un-mot-de-passe-solide") }

  def sign_in_with(email:, password:, **extra)
    post "/api/users/sign_in", params: { user: { email:, password: }.merge(extra) }, as: :json
  end

  it "connecte avec des identifiants valides" do
    sign_in_with(email: "marie@exemple.fr", password: "un-mot-de-passe-solide")

    expect(response).to have_http_status(:ok)
    expect(response.parsed_body["user"]["email"]).to eq("marie@exemple.fr")
    expect(response.parsed_body["csrf_token"]).to be_present

    get root_path
    expect(response.body).to include("data-current-user")
  end

  it "accepte « rester connecté »" do
    sign_in_with(email: "marie@exemple.fr", password: "un-mot-de-passe-solide", remember_me: true)

    expect(response).to have_http_status(:ok)
    expect(user.reload.remember_created_at).to be_present
  end

  it "renvoie le même message, que l'e-mail soit inconnu ou le mot de passe faux" do
    sign_in_with(email: "marie@exemple.fr", password: "mauvais-mot-de-passe")
    wrong_password = response.parsed_body
    expect(response).to have_http_status(:unauthorized)

    sign_in_with(email: "inconnu@exemple.fr", password: "mauvais-mot-de-passe")

    expect(response).to have_http_status(:unauthorized)
    expect(response.parsed_body).to eq(wrong_password)
    expect(wrong_password["error"]).to be_present
  end

  it "ferme la session à la déconnexion" do
    sign_in user

    delete "/api/users/sign_out", as: :json

    expect(response).to have_http_status(:ok)
    expect(response.parsed_body["csrf_token"]).to be_present
    get root_path
    expect(response.body).not_to include("data-current-user")
  end
end
