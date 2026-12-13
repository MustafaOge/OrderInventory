namespace OrderInventory.Application.DTOs;

// CreateOrder'ın cevabı: frontend yeni siparişin sayfasına gidebilsin diye id'yi döner.
public record OrderCreatedDto(int Id);
