require "rails_helper"

RSpec.describe "Page d'accueil", type: :request do
  it "répond 200 et affiche le nom de l'app" do
    get root_path

    expect(response).to have_http_status(:ok)
    expect(response.body).to include("VeggieScan")
  end

  it "ne transmet aucun utilisateur à un visiteur" do
    get root_path

    expect(response.body).not_to include("data-current-user")
  end

  it "transmet l'utilisateur connecté à React" do
    user = create(:user, email: "marie@exemple.fr")
    sign_in user

    get root_path

    expect(response.body).to include("data-current-user")
    expect(response.body).to include("marie@exemple.fr")
    expect(response.body).not_to include("encrypted_password")
  end
end
