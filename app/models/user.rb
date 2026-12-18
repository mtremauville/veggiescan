class User < ApplicationRecord
  GUEST_EMAIL = "invite@veggiescan.example".freeze

  devise :database_authenticatable, :registerable, :recoverable, :rememberable,
         :validatable, :lockable, :omniauthable, omniauth_providers: [ :google_oauth2 ]

  enum :role, { user: 0, admin: 1 }

  # Case à cocher du formulaire, non stockée : on enregistre la date à la place
  attribute :accept_terms, :boolean
  validates :accept_terms, acceptance: { allow_nil: false }, on: :create
  before_create { self.terms_accepted_at ||= Time.current }

  # Connexion Google : retrouve, rattache ou crée le compte
  def self.from_omniauth(auth)
    linked = find_by(provider: auth.provider, uid: auth.uid)
    return linked if linked
    return new unless auth.info.email_verified

    user = find_or_initialize_by(email: auth.info.email.to_s.downcase)
    user.assign_attributes(provider: auth.provider, uid: auth.uid)
    if user.new_record?
      user.assign_attributes(first_name: auth.info.first_name, password: Devise.friendly_token, accept_terms: true)
    end
    user.save
    user
  end

  # Compte de démonstration partagé (VS-11)
  def self.guest_account
    find_or_create_by!(email: GUEST_EMAIL) do |user|
      user.assign_attributes(guest: true, first_name: "Invité", password: Devise.friendly_token(32), accept_terms: true)
    end
  end

  # Ce que le navigateur a le droit de connaître
  def public_attributes
    slice(:id, :email, :first_name, :guest, :role)
  end
end
