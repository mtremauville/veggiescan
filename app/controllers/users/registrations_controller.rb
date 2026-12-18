module Users
  class RegistrationsController < Devise::RegistrationsController
    private
      def sign_up_params
        params.require(:user).permit(:email, :password, :first_name, :accept_terms)
      end

      # Devise appelle respond_with après chaque création : on répond en JSON
      def respond_with(resource, _options = {})
        if resource.persisted?
          render_user(resource, status: :created)
        else
          render_errors(resource)
        end
      end
  end
end
