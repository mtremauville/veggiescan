require "rails_helper"

RSpec.describe "Limitation des tentatives (VS-11, VS-12)", type: :request do
  def failed_login
    post "/api/users/sign_in", params: { user: { email: "x@exemple.fr", password: "faux" } }, as: :json
  end

  # Le temps est figé : les 6 requêtes tombent forcément dans la même minute
  it "bloque la 6e tentative de connexion en une minute" do
    freeze_time do
      5.times do
        failed_login
        expect(response).to have_http_status(:unauthorized)
      end

      failed_login

      expect(response).to have_http_status(:too_many_requests)
      expect(response.parsed_body["error"]).to be_present
    end
  end

  it "bloque le 11e accès invité en une minute" do
    freeze_time do
      10.times do
        post "/api/guest", as: :json
        expect(response).to have_http_status(:ok)
      end

      post "/api/guest", as: :json

      expect(response).to have_http_status(:too_many_requests)
    end
  end
end
