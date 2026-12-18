require "rails_helper"

RSpec.describe "Routes d'authentification", type: :routing do
  it "route l'API Devise" do
    expect(post: "/api/users").to route_to("users/registrations#create")
    expect(post: "/api/users/sign_in").to route_to("users/sessions#create")
    expect(delete: "/api/users/sign_out").to route_to("users/sessions#destroy")
    expect(post: "/api/users/password").to route_to("users/passwords#create")
    expect(put: "/api/users/password").to route_to("users/passwords#update")
    expect(get: "/api/users/unlock").to route_to("users/unlocks#show")
  end

  it "route Google (POST pour partir, GET pour revenir)" do
    expect(post: "/api/users/auth/google_oauth2").to route_to("users/omniauth_callbacks#passthru")
    expect(get: "/api/users/auth/google_oauth2/callback").to route_to("users/omniauth_callbacks#google_oauth2")
  end

  it "route l'accès invité" do
    expect(post: "/api/guest").to route_to("api/guests#create")
  end

  it "sert les pages React" do
    expect(get: "/").to route_to("pages#home")
    expect(get: "/connexion").to route_to("pages#home")
    expect(get: "/inscription").to route_to("pages#home")
    expect(get: "/mot-de-passe/oublie").to route_to("pages#home")
    expect(get: "/mot-de-passe/nouveau").to route_to("pages#home")
  end
end
