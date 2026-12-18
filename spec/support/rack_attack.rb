RSpec.configure do |config|
  # Chaque exemple repart avec des compteurs vides
  config.before { Rack::Attack.cache.store.clear }
end
