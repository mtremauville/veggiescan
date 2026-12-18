# Compteurs en mémoire en développement et en test, dans Redis en production
Rack::Attack.cache.store =
  if Rails.env.production?
    ActiveSupport::Cache::RedisCacheStore.new(url: ENV.fetch("REDIS_URL", "redis://localhost:6379/0"))
  else
    ActiveSupport::Cache::MemoryStore.new
  end

# nom de la règle => [ route POST surveillée, tentatives autorisées par minute et par IP ]
{
  "logins/ip" => [ "/api/users/sign_in", 5 ],
  "signups/ip" => [ "/api/users", 5 ],
  "passwords/ip" => [ "/api/users/password", 5 ],
  "guests/ip" => [ "/api/guest", 10 ]
}.each do |name, (path, limit)|
  Rack::Attack.throttle(name, limit: limit, period: 1.minute) do |request|
    request.ip if request.post? && request.path == path
  end
end

Rack::Attack.throttled_responder = lambda do |request|
  match = request.env["rack.attack.match_data"]
  retry_after = match[:period] - (match[:epoch_time] % match[:period])

  [
    429,
    { "content-type" => "application/json", "retry-after" => retry_after.to_s },
    [ { error: "Trop de tentatives, réessaie dans une minute." }.to_json ]
  ]
end
