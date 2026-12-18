module Users
  class PasswordsController < Devise::PasswordsController
    NEUTRAL_MESSAGE = "Si un compte existe pour cette adresse, un e-mail vient d'être envoyé. " \
                      "Le lien est valable 2 heures.".freeze

    # Même réponse que l'adresse existe ou non : on ne révèle rien
    def create
      resource_class.send_reset_password_instructions(resource_params)
      render json: { message: NEUTRAL_MESSAGE }
    end

    def update
      self.resource = resource_class.reset_password_by_token(resource_params)

      if resource.errors.empty?
        render json: { message: "Mot de passe mis à jour. Tu peux te connecter." }
      else
        render_errors(resource)
      end
    end
  end
end
