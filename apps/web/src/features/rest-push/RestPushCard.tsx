import { Card } from '@/components/ui/card';
import type { RestTimerApi } from '@/features/sessions/useRestTimer';
import { RestPushControl } from './RestPushControl';
import type { RestPushApi } from './useRestPush';

interface RestPushCardProps {
  restPush: RestPushApi;
  timer: Pick<RestTimerApi, 'endsAt'>;
}

/** Уведомления об отдыхе на главной: включение доступно сразу при запуске, без активной тренировки. */
export function RestPushCard({ restPush, timer }: RestPushCardProps) {
  if (restPush.state === 'checking') return null;

  return (
    <Card className="gap-3 px-5">
      <h2 className="font-semibold">Уведомления об отдыхе</h2>
      <RestPushControl restPush={restPush} timer={timer} plain />
    </Card>
  );
}
