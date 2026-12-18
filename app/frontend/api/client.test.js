import { ApiError, request } from './client'

const jsonResponse = (status, body) => ({ ok: status < 400, status, json: async () => body })

describe('request', () => {
  beforeEach(() => {
    document.head.innerHTML = '<meta name="csrf-token" content="jeton-1">'
    vi.stubGlobal('fetch', vi.fn())
  })

  afterEach(() => vi.unstubAllGlobals())

  it('envoie du JSON avec le jeton CSRF', async () => {
    fetch.mockResolvedValue(jsonResponse(200, {}))

    await request('/api/users/sign_in', { method: 'POST', body: { user: { email: 'a@exemple.fr' } } })

    const [path, options] = fetch.mock.calls[0]
    expect(path).toBe('/api/users/sign_in')
    expect(options.method).toBe('POST')
    expect(options.headers['X-CSRF-Token']).toBe('jeton-1')
    expect(options.headers.Accept).toBe('application/json')
    expect(options.body).toBe(JSON.stringify({ user: { email: 'a@exemple.fr' } }))
  })

  it('remet dans la page le nouveau jeton CSRF renvoyé par le serveur', async () => {
    fetch.mockResolvedValue(jsonResponse(200, { csrf_token: 'jeton-2' }))

    await request('/api/users/sign_in', { method: 'POST' })

    expect(document.querySelector('meta[name="csrf-token"]').content).toBe('jeton-2')
  })

  it('lève une ApiError avec les erreurs par champ', async () => {
    fetch.mockResolvedValue(jsonResponse(422, { errors: { email: ['est invalide'] } }))

    await expect(request('/api/users')).rejects.toMatchObject({
      status: 422,
      errors: { email: ['est invalide'] },
    })
  })

  it("lève une ApiError avec le message du serveur", async () => {
    fetch.mockResolvedValue(jsonResponse(401, { error: 'Identifiants incorrects' }))

    const attempt = request('/api/users/sign_in')

    await expect(attempt).rejects.toBeInstanceOf(ApiError)
    await expect(attempt).rejects.toThrow('Identifiants incorrects')
  })
})
