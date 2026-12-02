# Kampüs Etkinlik API (Sprint 10)

## Çalıştırma

```bash
cd backend
npm install
cp .env.example .env   # PORT, MONGODB_URI, JWT_SECRET, JWT_EXPIRES_IN (gerçek değerleri sadece .env'e yaz)
npm run seed   # örnek 6 etkinliği veritabanına yazar (önce siler; 2'si geçmiş tarihli)
npm run dev
```

## REST sözleşmesi

| Method | Endpoint                       | Amaç                       | Başarılı                  | Hata     | Durum     |
|--------|--------------------------------|----------------------------|---------------------------|----------|-----------|
| POST   | /auth/register                 | Kayıt                      | 201                       | 400, 409 | Çalışıyor |
| POST   | /auth/login                    | Giriş, JWT token           | 200 · { token, user }     | 401      | Çalışıyor |
| GET    | /auth/me                       | Token sahibi               | 200                       | 401      | Çalışıyor |
| GET    | /health                        | Sunucu durumu              | 200                       | —        | Çalışıyor |
| GET    | /events?search=&category=      | Liste, arama ve filtre     | 200                       | —        | Çalışıyor |
| GET    | /events/upcoming               | Yaklaşan etkinlikler       | 200 · tarihe göre sıralı  | —        | Çalışıyor |
| GET    | /events/:id                    | Tek etkinlik               | 200                       | 404      | Çalışıyor |
| POST   | /events                        | Yeni etkinlik              | 201                       | 400      | Çalışıyor |
| PATCH  | /events/:id                    | Güncelle (gönderilen alan) | 200 · güncel kayıt        | 400, 404 | Çalışıyor |
| DELETE | /events/:id                    | Sil                        | 204 · gövde yok           | 404      | Çalışıyor |

- POST, PATCH, DELETE `/events` için `Authorization: Bearer <token>` gerekir (yoksa 401). GET'ler açık.
- Etkinliğin `owner`'ı token'dan gelir. Başkasının etkinliğini değiştirmek/silmek 403.
- Tarih her yerde `"GG-AA-YYYY"` (ör. `"15-10-2026"`); veritabanında gerçek `Date`.
- Geçersiz ya da olmayan id her yerde 404.
- `_id`, `createdAt`, `updatedAt` PATCH ile değiştirilemez (400).

Bütün hatalar aynı biçimde döner:

```json
{ "error": { "message": "Event not found" } }
```
