require "rails_helper"

RSpec.describe "Page d'accueil", type: :request do
  it "répond 200 et affiche le nom de l'app" do
    get root_path

    expect(response).to have_http_status(:ok)
    expect(response.body).to include("VeggieScan")
  end
end
