module Users
  class SessionsController < Devise::SessionsController
    private
      def respond_with(resource, _options = {})
        render_user(resource)
      end

      # Après la déconnexion la session est neuve : on renvoie son jeton CSRF
      def respond_to_on_destroy(*)
        render json: { csrf_token: form_authenticity_token }
      end
  end
end
