# Placa UZ801 V3.0

Dados lidos de um modem com a placa `FY_UZ801_V3.0`.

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
