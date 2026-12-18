require "rails_helper"

RSpec.describe "Déblocage de compte (VS-12)", type: :request do
  let(:user) { create(:user) }

  it "débloque le compte avec le lien reçu par e-mail" do
    user.lock_access!(send_instructions: false)
    token = user.send_unlock_instructions

    get "/api/users/unlock", params: { unlock_token: token }

    expect(response).to redirect_to("/connexion?deblocage=ok")
    expect(user.reload).not_to be_access_locked
  end

  it "ramène à la connexion avec un message si le lien est invalide" do
    get "/api/users/unlock", params: { unlock_token: "n-importe-quoi" }

    expect(response).to redirect_to("/connexion?deblocage=invalide")
  end

  it "envoie un lien qui pointe vers ce déblocage" do
    10.times { user.valid_for_authentication? { false } }

    expect(ActionMailer::Base.deliveries.last.body.decoded).to include("/api/users/unlock?unlock_token=")
  end
end
