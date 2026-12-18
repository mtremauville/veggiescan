Rails.application.routes.draw do
  get "up" => "rails/health#show", as: :rails_health_check

  # API d'authentification (JSON), sous /api/users
  devise_for :users,
             path: "api/users",
             controllers: {
               registrations: "users/registrations",
               sessions: "users/sessions",
               passwords: "users/passwords",
               unlocks: "users/unlocks",
               omniauth_callbacks: "users/omniauth_callbacks"
             }

  namespace :api do
    resource :guest, only: :create
  end

  root "pages#home"

  # Pages React : le routeur du navigateur prend le relais après le chargement
  get "connexion", to: "pages#home", as: :sign_in_page
  get "inscription", to: "pages#home", as: :sign_up_page
  get "mot-de-passe/oublie", to: "pages#home", as: :forgot_password_page
  get "mot-de-passe/nouveau", to: "pages#home", as: :reset_password_page
end
