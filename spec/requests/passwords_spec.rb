require "rails_helper"

RSpec.describe "Mot de passe oublié (VS-10)", type: :request do
  let!(:user) { create(:user, email: "marie@exemple.fr") }

  def ask_for_reset(email)
    post "/api/users/password", params: { user: { email: } }, as: :json
  end

  def reset_password(token, password)
    put "/api/users/password", params: { user: { reset_password_token: token, password: } }, as: :json
  end

  describe "POST /api/users/password" do
    it "envoie un e-mail avec un lien vers la page de réinitialisation" do
      ask_for_reset("marie@exemple.fr")

      expect(response).to have_http_status(:ok)
      mail = ActionMailer::Base.deliveries.last
      expect(mail.to).to eq([ "marie@exemple.fr" ])
      expect(mail.body.decoded).to include("/mot-de-passe/nouveau?reset_password_token=")
    end

    it "répond la même chose pour une adresse inconnue, sans rien envoyer" do
      ask_for_reset("marie@exemple.fr")
      known = response.parsed_body
      ActionMailer::Base.deliveries.clear

      ask_for_reset("inconnue@exemple.fr")

      expect(response).to have_http_status(:ok)
      expect(response.parsed_body).to eq(known)
      expect(ActionMailer::Base.deliveries).to be_empty
    end
  end

  describe "PUT /api/users/password" do
    let(:token) { user.send_reset_password_instructions }

    it "change le mot de passe" do
      reset_password(token, "nouveau-mot-de-passe-12")

      expect(response).to have_http_status(:ok)
      expect(user.reload.valid_password?("nouveau-mot-de-passe-12")).to be(true)
    end

    it "refuse un lien déjà utilisé" do
      reset_password(token, "nouveau-mot-de-passe-12")
      reset_password(token, "encore-un-autre-mot-de-passe")

      expect(response).to have_http_status(422)
      expect(response.parsed_body["errors"]).to have_key("reset_password_token")
    end

    it "refuse un lien de plus de 2 heures" do
      raw_token = token

      travel(3.hours) { reset_password(raw_token, "nouveau-mot-de-passe-12") }

      expect(response).to have_http_status(422)
      expect(response.parsed_body["errors"]).to have_key("reset_password_token")
    end

    it "refuse un mot de passe trop court" do
      reset_password(token, "court")

      expect(response).to have_http_status(422)
      expect(response.parsed_body["errors"]).to have_key("password")
    end
  end
end
