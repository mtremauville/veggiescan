# Réponses JSON communes aux contrôleurs d'authentification.
# Devise renouvelle la session à chaque connexion ou déconnexion : on renvoie
# donc un nouveau jeton CSRF que le client remet dans la page.
module AuthJson
  extend ActiveSupport::Concern

  private
    def render_user(user, status: :ok)
      render json: { user: user.public_attributes, csrf_token: form_authenticity_token }, status: status
    end

    def render_errors(record)
      render json: { errors: record.errors.to_hash(true) }, status: 422
    end
end
