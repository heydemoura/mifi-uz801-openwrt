/* SPDX-License-Identifier: GPL-3.0-or-later */
'use strict';
'require baseclass';
'require fs';
'require network';

/* Cartoes de resumo do MiFi. Somente leitura. */
const STATES = {
	connected: 'Conectado', connecting: 'Conectando', registered: 'Na rede, sem dados',
	searching: 'Procurando rede', enabled: 'Procurando rede', enabling: 'Ligando',
	initializing: 'Iniciando', disabled: 'Desligado', locked: 'Chip pede PIN'
};
const REASONS = { 'sim-missing': 'Sem chip', 'sim-error': 'Erro no chip' };

const known = (v) => (v && v != '--') ? v : null;
/* o processador reduz a velocidade a partir de 75 graus */
const QUENTE = 75;

function card(name, value, note, level, tone) {
	return E('div', { 'class': 'm-card' + (tone ? ' ' + tone : '') }, [
		E('span', { 'class': 'm-name' }, [ name ]),
		E('strong', {}, [ value ]),
		level == null ? '' : E('div', { 'class': 'm-bar' }, [ E('i', { 'style': 'width:%d%%'.format(Math.max(0, Math.min(100, level))) }) ]),
		E('span', { 'class': 'm-note' }, [ note ])
	]);
}

return baseclass.extend({
	title: 'Agora',

	load() {
		return Promise.all([
			L.resolveDefault(fs.read('/tmp/mifi/agora.json'), null),
			L.resolveDefault(fs.exec('/usr/bin/mmcli', [ '-m', 'any', '-J' ]), {}),
			L.resolveDefault(network.getWifiNetworks(), []).then((nets) => Promise.all(nets.map((n) =>
				L.resolveDefault(n.getAssocList(), []).then((l) => ({ up: n.isUp(), ssid: n.getActiveSSID(), clients: l.length })))))
		]);
	},

	render([ now, mm, nets ]) {
		let m = null, b = null;
		try { b = JSON.parse(now); } catch (e) {}
		try { m = JSON.parse(mm.stdout).modem; } catch (e) {}

		const temp = b ? b.temp : null;
		const tempNote = b ? '%sProcessador em %d%%'.format(temp >= QUENTE ? 'Quente: melhore a ventilação. ' : '', b.cpu)
			: 'Sem leitura. Saia e entre de novo no painel';

		const state = m ? m.generic.state : null;
		const online = state == 'connected';
		const quality = m && online ? +m.generic['signal-quality'].value : null;
		const oper = m ? known(m['3gpp']['operator-name']) : null;
		const tech = m ? (m.generic['access-technologies'] || []).join(', ').toUpperCase().replace('LTE', '4G').replace('UMTS', '3G') : '';
		const radio = m ? (REASONS[m.generic['state-failed-reason']] || STATES[state] || 'Com falha') : 'Rádio não respondeu';

		const up = nets.filter((n) => n.up);
		const clients = up.reduce((s, n) => s + n.clients, 0);

		return E('div', { 'class': 'm-cards' }, [
			card('Internet móvel', oper || radio, [ oper ? radio : null, tech || null, quality != null ? 'sinal %d%%'.format(quality) : null ].filter((x) => x).join(', ') || 'Bandas 1, 3, 5 e 7 no Brasil', quality, online ? 'good' : 'bad'),
			card('Wi-Fi', up.length ? up.map((n) => n.ssid).join(', ') : 'Desligado', up.length ? (clients == 1 ? '1 aparelho conectado' : '%d aparelhos conectados'.format(clients)) : 'Ligue em Rede, Wi-Fi', null, up.length ? 'good' : 'bad'),
			card('Temperatura', temp == null ? 'Sem dados' : '%d °C'.format(temp), tempNote, temp, temp == null || temp >= QUENTE ? 'bad' : 'good')
		]);
	}
});
