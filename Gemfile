source "https://rubygems.org"

# Bundle edge Rails instead: gem "rails", github: "rails/rails", branch: "main"
gem "rails", "~> 8.1.4", ">= 8.1.4.1"
# The modern asset pipeline for Rails [https://github.com/rails/propshaft]
gem "propshaft"
# Use postgresql as the database for Active Record
gem "pg", "~> 1.1"
# Use the Puma web server [https://github.com/puma/puma]
gem "puma", ">= 5.0"
# Use Redis adapter to run Action Cable in production
# gem "redis", ">= 4.0.1"

# Use Active Model has_secure_password [https://guides.rubyonrails.org/active_model_basics.html#securepassword]
# gem "bcrypt", "~> 3.1.7"

# Windows does not include zoneinfo files, so bundle the tzinfo-data gem
gem "tzinfo-data", platforms: %i[ windows jruby ]

# Reduces boot times through caching; required in config/boot.rb
gem "bootsnap", require: false

# Deploy this application anywhere as a Docker container [https://kamal-deploy.org]
gem "kamal", require: false

# Add HTTP asset caching/compression and X-Sendfile acceleration to Puma [https://github.com/basecamp/thruster/]
gem "thruster", require: false

# Use Active Storage variants [https://guides.rubyonrails.org/active_storage_overview.html#transforming-images]
gem "image_processing", "~> 1.2"

group :development, :test do
  # See https://guides.rubyonrails.org/debugging_rails_applications.html#debugging-with-the-debug-gem
  gem "debug", platforms: %i[ mri windows ], require: "debug/prelude"

  # Audits gems for known security defects (use config/bundler-audit.yml to ignore issues)
  gem "bundler-audit", require: false

  # Static analysis for security vulnerabilities [https://brakemanscanner.org/]
  gem "brakeman", require: false

  # Omakase Ruby styling [https://github.com/rails/rubocop-rails-omakase/]
  gem "rubocop-rails-omakase", require: false
end

group :development do
  # Use console on exceptions pages [https://github.com/rails/web-console]
  gem "web-console"
end

gem "vite_rails", ">= 3.11"

gem "devise", ">= 5.0"
gem "omniauth-google-oauth2", ">= 1.2"
gem "omniauth-rails_csrf_protection", ">= 2.0"

gem "sidekiq", ">= 8.1"
gem "sidekiq-cron", ">= 2.4"
gem "redis", ">= 6.1"

gem "faraday", ">= 2.16"
gem "pundit", ">= 2.5"
gem "rack-attack", ">= 6.8"

gem "rspec-rails", ">= 8.1", groups: [ :development, :test ]
gem "factory_bot_rails", ">= 6.5", groups: [ :development, :test ]
gem "faker", ">= 3.8", groups: [ :development, :test ]
gem "dotenv-rails", ">= 3.2", groups: [ :development, :test ]

gem "shoulda-matchers", ">= 8.0", group: :test
gem "capybara", ">= 3.40", group: :test
gem "selenium-webdriver", ">= 4.55", group: :test
gem "webmock", ">= 5.1", group: :test
gem "vcr", ">= 6.4", group: :test
gem "simplecov", ">= 1.3", group: :test

gem "annotaterb", ">= 4.26", group: :development

gem "rails-i18n", ">= 8.1"
gem "devise-i18n", ">= 1.16"

gem "letter_opener", ">= 1.10", group: :development
