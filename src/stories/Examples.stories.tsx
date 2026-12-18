import { Example } from '../examples'
export default {
  title: 'Examples/Forms',
  parameters: {
    docs: {
      description: {
        component:
          '데모용 요청입니다. 오류 재현을 켜고 제출한 다음, 다시 시도하여 입력값이 유지되는지 확인하세요.',
      },
    },
  },
}
export const StayFlow = { render: () => <Example canvas={false} /> }
export const CanvasStudio = { globals: { brand: 'canvas' }, render: () => <Example canvas /> }
