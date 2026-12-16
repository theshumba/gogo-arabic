import { lazy, Suspense } from 'react';
const Desk = lazy(() => import('../../study/Desk.jsx'));
function Panel(props) {
  return (
    <Suspense
      fallback={
        <div className="study-room">
          <div className="ppanel study-sheet" role="status">
            Opening the books…
          </div>
        </div>
      }
    >
      <Desk {...props} />
    </Suspense>
  );
}
export default { id: 'study', label: 'The long table', order: 4, unlocked: (o) => !!o, Panel };
