// 003-min-length: trim 후 2~20자 (_docs/tasks/003-min-length/specs/behavior.md). 서버 검증이 최종 판단.
export const RULES = Object.freeze({ minLength: 2, maxLength: 20 })
export const RELEASE = '003-min-length'
export function validate(body) {
  if (typeof body !== 'string') return { error: 'body는 문자열이어야 합니다' }
  const text = body.trim()
  if (text.length < RULES.minLength || text.length > RULES.maxLength) return { error: `공백 제거 후 ${RULES.minLength}~${RULES.maxLength}자로 입력하세요` }
  return { text }
}
