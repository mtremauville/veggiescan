FactoryBot.define do
  factory :user do
    sequence(:email) { |n| "utilisateur#{n}@exemple.fr" }
    first_name { Faker::Name.first_name }
    password { "un-mot-de-passe-solide" }
    accept_terms { true }

    trait :admin do
      role { :admin }
    end
  end
end
