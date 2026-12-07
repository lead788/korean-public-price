'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	getPublicPrice: { path: "/rest/public_price", method: "POST" },
	getCommercialStdPrice: { path: "/rest/std_price_commercial", method: "POST" },
};

/** 공시가격 추이 분석 */
function getPublicPrice(input, options) {
	return request(OPS.getPublicPrice, input, options);
}

/** 상가·오피스텔 기준시가 */
function getCommercialStdPrice(input, options) {
	return request(OPS.getCommercialStdPrice, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		getPublicPrice: bind(getPublicPrice),
		getCommercialStdPrice: bind(getCommercialStdPrice),
	};
}

module.exports = getPublicPrice;
module.exports.default = getPublicPrice;
Object.assign(module.exports, { getPublicPrice, getCommercialStdPrice, createClient, ApickError });
