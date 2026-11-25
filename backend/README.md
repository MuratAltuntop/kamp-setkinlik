# Kampüs Etkinlik API (Sprint 9)

## Çalıştırma

```bash
cd backend
npm install
cp .env.example .env   # PORT ve MONGODB_URI (kendi Atlas adresini sadece .env'e yaz)
npm run seed   # örnek 6 etkinliği veritabanına yazar (önce siler; 2'si geçmiş tarihli)
npm run dev
```

## REST sözleşmesi

| Method | Endpoint                       | Amaç                       | Başarılı                  | Hata     | Durum     |
|--------|--------------------------------|----------------------------|---------------------------|----------|-----------|
| GET    | /health                        | Sunucu durumu              | 200                       | —        | Çalışıyor |
| GET    | /events?search=&category=      | Liste, arama ve filtre     | 200                       | —        | Çalışıyor |
| GET    | /events/upcoming               | Yaklaşan etkinlikler       | 200 · tarihe göre sıralı  | —        | Çalışıyor |
| GET    | /events/:id                    | Tek etkinlik               | 200                       | 404      | Çalışıyor |
| POST   | /events                        | Yeni etkinlik              | 201                       | 400      | Çalışıyor |
| PATCH  | /events/:id                    | Güncelle (gönderilen alan) | 200 · güncel kayıt        | 400, 404 | Çalışıyor |
| DELETE | /events/:id                    | Sil                        | 204 · gövde yok           | 404      | Çalışıyor |

- Tarih her yerde `"GG-AA-YYYY"` (ör. `"15-10-2026"`); veritabanında gerçek `Date`.
- Geçersiz ya da olmayan id her yerde 404.
- `_id`, `createdAt`, `updatedAt` PATCH ile değiştirilemez (400).

Bütün hatalar aynı biçimde döner:

```json
{ "error": { "message": "Event not found" } }
```
