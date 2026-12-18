module Users
  class UnlocksController < Devise::UnlocksController
    # Le lien de l'e-mail arrive ici ; on renvoie l'utilisateur sur l'écran de connexion React
    def show
      user = User.unlock_access_by_token(params[:unlock_token])
      redirect_to(user.errors.empty? ? "/connexion?deblocage=ok" : "/connexion?deblocage=invalide")
    end
  end
end
