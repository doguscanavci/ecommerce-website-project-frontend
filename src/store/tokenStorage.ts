// Giriş token'ını saklar/okur/siler.
// "Remember me" işaretliyse localStorage (tarayıcı kapanıp açılsa da kalır),
// işaretsizse sessionStorage (sekme açık kaldığı sürece kalır, F5 oturumu kapatmaz).
// İki depoda da anahtar 'token': daha önce localStorage'a yazılmış eski token'lar aynen çalışır.
const TOKEN_KEY = 'token';

export type TokenPersistence = 'local' | 'session';

const getStorage = (persistence: TokenPersistence): Storage =>
  persistence === 'local' ? localStorage : sessionStorage;

const readFrom = (persistence: TokenPersistence): string | null => {
  try {
    return getStorage(persistence).getItem(TOKEN_KEY);
  } catch {
    // Depoya erişilemiyor (ör. tarayıcı ayarları): token yok say
    return null;
  }
};

/**
 * Token'ı okur. Önce sessionStorage: o sekmede yapılmış girişe ait olduğu için, başka bir sekmede
 * "remember me" ile localStorage'a yazılmış token'dan önce gelir. İkisinde de yoksa null.
 */
export const readToken = (): { token: string; persistence: TokenPersistence } | null => {
  const sessionToken = readFrom('session');
  if (sessionToken) return { token: sessionToken, persistence: 'session' };

  const localToken = readFrom('local');
  if (localToken) return { token: localToken, persistence: 'local' };

  return null;
};

/** Token'ı yalnızca seçilen depoya yazar (diğerine dokunmaz). Yazılamazsa sessizce geçer. */
export const writeToken = (token: string, persistence: TokenPersistence): void => {
  try {
    getStorage(persistence).setItem(TOKEN_KEY, token);
  } catch {
    // Oturum bellekte (axios header + Redux) sürer; yalnızca yenilemede korunmaz
  }
};

/** Token'ı iki depodan da siler. */
export const clearToken = (): void => {
  for (const persistence of ['local', 'session'] as const) {
    try {
      getStorage(persistence).removeItem(TOKEN_KEY);
    } catch {
      // Depoya erişilemiyor: silinecek bir şey de yok
    }
  }
};
