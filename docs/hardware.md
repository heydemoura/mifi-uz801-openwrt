# Placas UZ801 V3.0 e V2.1

Dados lidos de um modem com a placa `FY_UZ801_V3.0`. As diferenças da `FY_UZ801_V2.1` estão no fim.

- Chip: Qualcomm MSM8916, 4 núcleos Cortex-A53, sem secure boot
- Memória: eMMC de 7471104 setores (3,8 GB), 27 partições no Android
- RAM: o OpenWrt enxerga 374 MB
- Android 4.4.4, versão `V2.3.7`, painel em `192.168.100.1`
- Bandas LTE informadas pelo modem: 1, 3, 5, 7, 8, 20, 38, 40 e 41. Sem a 28. No 3G: 1 e 8.
- Sem bateria: a energia vem do USB
- Partições próprias de cada aparelho (IMEI e calibração): `fsc fsg modem modemst1 modemst2 persist sec`

## Depuração USB no Android

Vem desligada. O painel original liga pela página `usbdebug.html`, que envia `{"funcNo":2001}` para `/ajax`. Depois disso o modem aparece como `05c6:90b6`, com ADB de root. O instalador faz isso sozinho.

## GPIOs do TLMM (base 902 no Android)

| GPIO | Nome no Android | Função |
|---|---|---|
| 6 | wifi | LED azul, ícone de Wi-Fi |
| 7 | red | LED vermelho, ícone de sinal |
| 8 | green | LED verde, ícone de sinal |
| 23 | key_reset | botão Reset |

## Partições depois da instalação

As 14 primeiras seguem o msm8916-openwrt. `rootfs_data` guarda as configurações, `misc` conta as partidas que não terminam e `recovery` tem o sistema de recuperação, que atende em `192.168.10.1` pelo USB.

## O que muda na V2.1

Comparação entre um modem de cada placa:

| Item | V3.0 | V2.1 |
|---|---|---|
| Código na placa | `410-06K016186A` | `410-06K015062A` |
| Android | `V2.3.7` | `V3.4.3` |
| Firmware do rádio | `UZ801_V3.0_21_V01R01B10` (MPSS.DPM.1.0.1.C1-00121) | `UZ801_V01R01B04` (MPSS.DPM.1.0.R6-00002) |
| 4G | 1, 3, 5, 7, 8, 20, 38, 40, 41 | 1, 3, 5, 40 |
| 3G | 1, 8 | 1 |

São iguais: chip, memória (`S10004`), tabela de partições, GPIOs dos LEDs e do Reset, e as partições `sbl1`, `rpm`, `tz` e `hyp` de fábrica.
