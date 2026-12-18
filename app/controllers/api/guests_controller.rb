module Api
  class GuestsController < ApplicationController
    # Connecte au compte de démonstration partagé (remis à zéro chaque nuit, partie 3)
    def create
      user = User.guest_account
      sign_in(:user, user)
      render_user(user)
    end
  end
end
