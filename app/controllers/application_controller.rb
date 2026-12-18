class ApplicationController < ActionController::Base
  # Seuls les navigateurs modernes : WebP, web push, badges, import maps, CSS nesting et :has.
  allow_browser versions: :modern

  include AuthJson
end
