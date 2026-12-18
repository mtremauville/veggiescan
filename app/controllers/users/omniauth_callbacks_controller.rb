module Users
  class OmniauthCallbacksController < Devise::OmniauthCallbacksController
    def google_oauth2
      user = User.from_omniauth(request.env["omniauth.auth"])

      if user.persisted? && user.active_for_authentication?
        sign_in_and_redirect user, event: :authentication
      else
        redirect_to "/connexion?erreur=google_impossible"
      end
    end

    # Refus sur l'écran Google, erreur réseau, etc.
    def failure
      redirect_to "/connexion?erreur=google_annule"
    end
  end
end
