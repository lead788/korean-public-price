export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface GetPublicPriceInput {
	/** 필지고유번호 19자리 */
	pnu: string;
	/** 공시 기준연도(YYYY) */
	stdrYear: string;
	/** 유형(apart 공동주택·indvdHouse 개별주택·indvdLand 개별공시지가, 기본 apart) */
	priceType?: string;
	/** 공동주택 동(공동주택일 때 필수) */
	dongNm?: string;
	/** 공동주택 호(공동주택일 때 필수) */
	hoNm?: string;
	/** 조회 연수(1~5, 기본 3) */
	priceYears?: number;
}
/** 공시가격 추이 분석 */
export function getPublicPrice(input: GetPublicPriceInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetCommercialStdPriceInput {
	/** 지번 또는 도로명 주소입니다. 끝에 `101호`처럼 호실 번호를 붙여 보내면 그 호실만 조회합니다. `dong`·`ji`를 보내지 않으면 필수입니다. */
	address?: string;
	/** 법정동코드 10자리입니다. `address` 대신 `ji`와 함께 직접 보냅니다. */
	dong?: string;
	/** 번지입니다(예: `431`). `address` 대신 `dong`과 함께 직접 보냅니다. */
	ji?: string;
	/** 지번의 호(부번지)입니다. 건물을 특정할 때 보냅니다. */
	ho?: string;
	/** 호실 번호입니다(예: `101`). 보내면 해당 호실만 돌려줍니다. */
	unit_no?: string;
}
/** 상가·오피스텔 기준시가 */
export function getCommercialStdPrice(input: GetCommercialStdPriceInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	getPublicPrice(input: GetPublicPriceInput, options?: ApickOptions): Promise<ApickResponse>;
	getCommercialStdPrice(input: GetCommercialStdPriceInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof getPublicPrice;
export default main;
