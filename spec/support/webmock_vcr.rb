require "webmock/rspec"
require "vcr"

# Aucun appel réseau réel dans les tests, sauf vers la machine locale
WebMock.disable_net_connect!(allow_localhost: true)

VCR.configure do |config|
  config.cassette_library_dir = "spec/cassettes"
  config.hook_into :webmock
  config.configure_rspec_metadata!
  config.ignore_localhost = true
  config.default_cassette_options = { record: :once, match_requests_on: %i[method uri] }
end
