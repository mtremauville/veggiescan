require "rails_helper"

RSpec.describe "Essayer sans compte (VS-11)", type: :request do
  it "connecte au compte invité et le réutilise d'une visite à l'autre" do
    expect { 2.times { post "/api/guest", as: :json } }.to change(User, :count).by(1)

    expect(response).to have_http_status(:ok)
    expect(response.parsed_body["user"]).to include("guest" => true, "email" => User::GUEST_EMAIL)

    get root_path
    expect(response.body).to include("data-current-user")
  end
end
