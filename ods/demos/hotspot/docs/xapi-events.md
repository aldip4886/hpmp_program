# Spesifikasi xAPI (Experience API / Tin Can)

Modul ini memancarkan statement xAPI standar untuk pencatatan *learning analytics*:

## Daftar Statement yang Dihasilkan

| Event | Verb ID | Objek ID | Keterangan |
|---|---|---|---|
| Inisialisasi | `http://adlnet.gov/expapi/verbs/initialized` | `{activityId}` | Dikirim saat aplikasi pertama kali dimuat |
| Hotspot Dibuka | `http://adlnet.gov/expapi/verbs/interacted` | `{activityId}/{hotspotId}` | Dikirim saat peserta mengklik atau membuka modal hotspot objek |
| Selesai Seluruhnya | `http://adlnet.gov/expapi/verbs/completed` | `{activityId}` | Dikirim saat seluruh 8 hotspot telah dieksplorasi |

## Format Payload Completed
```json
{
  "verb": {
    "id": "http://adlnet.gov/expapi/verbs/completed",
    "display": {
      "id": "menyelesaikan seluruh eksplorasi hotspot",
      "en-US": "completed all hotspot exploration"
    }
  },
  "result": {
    "completion": true,
    "success": true,
    "score": {
      "raw": 8,
      "max": 8,
      "scaled": 1.0
    }
  }
}
```
