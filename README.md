# OrderInventory

Ürün stoku ve sipariş yönetimi uygulaması. Backend ASP.NET Core Web API (Clean Architecture, EF Core, PostgreSQL),
frontend React + TypeScript.

**Canlı demo:** [orderinventory-web.mustafaoge1221.workers.dev](https://orderinventory-web.mustafaoge1221.workers.dev)

> Backend Render'ın ücretsiz planında çalışıyor ve 15 dakika istek gelmezse uyuyor. İlk açılışta ürünlerin
> gelmesi ~1 dakika sürebilir.

Ürünleri listeleme, detay görme ve sipariş verme herkese açık. Ürün ekleme, düzenleme ve silme giriş ister.

| Ürün listesi | Ürün detayı ve sipariş |
|---|---|
| ![Ürün listesi](docs/screenshots/urun-listesi.png) | ![Ürün detayı](docs/screenshots/urun-detay.png) |

## İçindekiler

- [Teknolojiler](#teknolojiler)
- [Çalıştırma](#çalıştırma)
- [Frontend](#frontend)
- [Yayınlama](#yayınlama)
- [Testler](#testler)
- [Mimari kararlar](#mimari-kararlar)
- [Bilinen eksikler](#bilinen-eksikler)

## Teknolojiler

| Katman | Kullanılanlar |
|---|---|
| Backend | .NET 10, ASP.NET Core Web API, EF Core, PostgreSQL, JWT, rate limiting, OpenAPI + Scalar |
| Frontend | React 19, TypeScript, Vite, React Router, TanStack Query, react-hook-form + zod, openapi-fetch, Tailwind CSS, shadcn/ui |
| Test | xUnit, Moq, Testcontainers |
| Yayın | Docker, Render (API), Neon (PostgreSQL), Cloudflare Workers (frontend) |

## Çalıştırma

### Gereksinimler

- **.NET 10 SDK** — projeyi yerel olarak derlemek ve unit testleri çalıştırmak için.
- **Docker Engine/Desktop ve Docker Compose v2** — API'yi, PostgreSQL'i ve PostgreSQL entegrasyon testlerini çalıştırmak için.
- Varsayılan olarak **8080** (API) ve **5433** (PostgreSQL host portu) portlarının boş olması gerekir. Portlar `.env` dosyasından değiştirilebilir.

### Docker ile başlatma

1. `.env` dosyanız yoksa örnek dosyadan oluşturun:

   ```bash
   if [ ! -f .env ]; then cp .env.example .env; fi
   ```

2. `.env` içindeki `POSTGRES_PASSWORD` değerini yerel kullanım için değiştirin. `.env` dosyası Git'e ve Docker build context'ine dahil edilmez.

3. API'yi ve PostgreSQL'i derleyip başlatın:

   ```bash
   docker compose up -d --build
   ```

4. Veritabanı ilk kez oluşturuluyorsa veya yeni bir EF Core migration'ı eklendiyse migration'ları uygulayın:

   ```bash
   docker compose run --build --rm migrate
   ```

Mevcut ve migration'ları uygulanmış bir veritabanıyla günlük kullanımda ilk komut yeterlidir. İlk kurulumda migration komutunu da çalıştırın; Compose migration'ları API başlarken otomatik uygulamaz. API, PostgreSQL'in health check'i başarılı olduktan sonra başlar.

### Adresler ve servis yönetimi

- **Scalar API arayüzü:** [http://localhost:8080/scalar](http://localhost:8080/scalar)
- **OpenAPI belgesi:** [http://localhost:8080/openapi/v1.json](http://localhost:8080/openapi/v1.json)

Servis durumunu ve API loglarını görmek için:

```bash
docker compose ps
docker compose logs -f api
```

Servisleri durdurmak için:

```bash
docker compose down
```

Bu komut PostgreSQL verilerini volume'da tutar. Yerel veritabanını da silmek için `docker compose down -v` kullanılabilir; bu komut volume'daki verileri kalıcı olarak siler.

### Docker olmadan (`dotnet run`) çalıştırma

`appsettings.json` içinde veritabanı şifresi tutulmaz. Yerel geliştirmede bağlantı cümlesi [user-secrets](https://learn.microsoft.com/aspnet/core/security/app-secrets) ile verilir (yalnızca `Development` ortamında okunur):

```bash
dotnet user-secrets set "ConnectionStrings:DefaultConnection" \
  "Host=localhost;Port=5432;Database=OrderInventoryDb;Username=postgres;Password=<şifreniz>" \
  --project src/OrderInventory.Api

dotnet run --project src/OrderInventory.Api
```

Docker Compose ile çalışırken bağlantı cümlesi `ConnectionStrings__DefaultConnection` ortam değişkeniyle `.env` dosyasındaki değerlerden oluşturulur; user-secrets gerekmez.

### Giriş ayarları

Proje kökünde yer tutucuları kendi test hesabınızın bilgileriyle değiştirin.
İmzalama anahtarı için rastgele 32 baytın Base64 karşılığını kullanın.
Bash'te son komuttaki anahtar yer tutucusu yerine `"$(openssl rand -base64 32)"`
yazarak anahtarı ekrana basmadan üretebilirsiniz.

```bash
dotnet user-secrets set "Login:Email" '<test-e-postası>' --project src/OrderInventory.Api
dotnet user-secrets set "Login:Password" '<test-parolası>' --project src/OrderInventory.Api
dotnet user-secrets set "Login:SigningKey" '<base64-anahtar>' --project src/OrderInventory.Api
dotnet run --project src/OrderInventory.Api --launch-profile http
```

[Scalar](http://localhost:5271/scalar) üzerinden `POST /api/Auth/Login` isteğine
`email` ve `password` gönderin. Başarılı girişte 200 ve `accessToken` alanında
15 dakika geçerli bir JWT döner. Yanlış bilgilerde 401, eksik veya geçersiz
sunucu ayarlarında 503, dakikada 10'dan fazla denemede 429 döner.
Ürün ekleme, düzenleme ve silme bu token'ı gerektirir; listeleme ve sipariş gerektirmez.

Canlı ortamda aynı ayarlar environment variable ile verilir: `Login__Email`, `Login__Password`,
`Login__SigningKey` ve frontend'in adresi için `Cors__AllowedOrigins__0`.

## Frontend

`web` klasöründe. API tipleri backend'in OpenAPI belgesinden üretilir, istekler bu tiplerle yazılır.

```bash
cd web
npm install
npm run dev          # http://localhost:5173
```

Geliştirirken `/api` ile başlayan istekleri Vite, `http://localhost:5271` adresindeki backend'e iletir
(`vite.config.ts` → `proxy`). Backend'i `dotnet run --project src/OrderInventory.Api --launch-profile http`
ile başlatın.

| Komut | Ne yapar |
|---|---|
| `npm run build` | Tip kontrolü ve `dist` klasörüne production build |
| `npm run lint` | oxlint |
| `npm run api:tipler` | Çalışan backend'den `src/api/schema.d.ts` tiplerini yeniden üretir |
| `npm run deploy` | Build alır ve Cloudflare'e yükler |

Klasör yapısı özellik bazlıdır: `src/features/products`, `src/features/orders`, `src/features/auth`.
Her klasörde ekranlar ve o ekranların veri hook'ları (`useProducts`, `useCreateOrder`...) birlikte durur.

## Yayınlama

| Parça | Nerede | Nasıl |
|---|---|---|
| Veritabanı | Neon (PostgreSQL) | Migration'lar `Dockerfile`'daki `migrate` hedefiyle uygulanır |
| API | Render (Docker) | `main` branch'ine push'ta otomatik yayınlanır |
| Frontend | Cloudflare Workers (statik dosyalar) | `web` içinde `npm run deploy` |

Render'daki environment variable'lar: `ConnectionStrings__DefaultConnection`, `Login__Email`,
`Login__Password`, `Login__SigningKey`, `Cors__AllowedOrigins__0` (frontend'in adresi, sonunda `/` olmadan) ve `PORT=8080`.

Frontend'in API adresi `web/.env.production` dosyasındaki `VITE_API_URL`'den gelir ve build sırasında koda yazılır.
Gizli bilgi içermez. `web/wrangler.jsonc` bulunamayan adreslerde `index.html` döndürür, böylece React Router'ın
sayfaları doğrudan linkle ve yenilemede de açılır.

## Testler

Unit testleri çalıştırmak için:

```bash
dotnet test test/OrderInventory.Tests/OrderInventory.Tests.csproj
```

PostgreSQL concurrency entegrasyon testi Testcontainers ile geçici bir PostgreSQL container'ı başlatır; bu nedenle Docker çalışıyor olmalıdır.

## Mimari kararlar

- **Clean Architecture:** Domain, Application, Infrastructure ve API katmanları ayrıdır. İş kuralları Application/Domain katmanlarında, veritabanı ve HTTP ayrıntıları ise ilgili altyapı katmanlarında tutulur; bu ayrım bağımlılıkları sınırlar ve test edilebilirliği artırır.
- **Generic Repository kullanılmaması:** `IProductRepository` ve `IOrderRepository`, domain'e özgü sorguları açıkça ifade eder. Genel bir CRUD repository'si çoğu zaman EF Core davranışını tekrarlar ve gereken sorgu özelliklerini gizler.
- **Unit of Work:** `IUnitOfWork` yalnızca `SaveChangesAsync` çağrısını temsil eder. Repository'lerin aynı scoped `AppDbContext` üzerindeki değişiklikleri tek noktadan kaydedilir; change tracking ve transaction yönetimi EF Core'a bırakılır.
- **Stok ve siparişin birlikte kaydedilmesi:** Sipariş oluşturulurken stok düşürme ve sipariş ekleme aynı `SaveChangesAsync` çağrısında kaydedilir. EF Core'un ilişkisel sağlayıcısı bu değişiklikleri tek transaction içinde uygular; işlem başarısız olursa birlikte geri alınırlar.
- **Ürün stoğunda concurrency kontrolü:** PostgreSQL'in her satır güncellemesinde değiştirdiği `xmin` sistem sütunu, ürünler için optimistic concurrency token olarak kullanılır. Eski stok verisine dayalı güncelleme `DbUpdateConcurrencyException` üretir; API bunu `409 Conflict` olarak yanıtlar.

## Bilinen eksikler

- Giriş tek hesapla çalışıyor; kullanıcı kaydı ve rol yok. Sipariş işlemleri giriş gerektirmiyor.
- Ürün fiyatı ve sipariş toplamı sunucu tarafında hesaplanıp doğrulanmalı; şu anda fiyat istemciden geliyor.
- Concurrency koruması ürün satırlarında mevcut; otomatik retry politikası ve tüm iş akışlarını kapsayan daha geniş concurrency testleri yok.
- Redis cache ve RabbitMQ mesajlaşması eklenmedi.
- Entegrasyon test kapsamı sınırlı; PostgreSQL testi şu anda eşzamanlı son stok siparişi senaryosuna odaklanıyor. API uçtan uca senaryoları da artırılmalı.
- Frontend'de token sadece bellekte tutuluyor; sayfa yenilenince oturum kapanıyor.
- Frontend için otomatik test yok.
- Frontend yayını elle yapılıyor (`npm run deploy`); push'ta otomatik yayın yok.
- Docker Compose ayarları yerel geliştirme içindir. Production için TLS, secret yönetimi ve merkezi loglama/izleme ayrıca yapılandırılmalı.
