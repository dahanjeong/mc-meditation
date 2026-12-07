import { BottomNav } from '@/components/BottomNav/BottomNav';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-primary-500">MC Meditation</h1>
        <p className="mt-4 text-lg text-secondary-600">마음을챙기는 명상 앱</p>
        <p className="mt-8 text-gray-500">프로젝트가 초기화되었습니다.</p>
        <p className="text-gray-400">개발을 계속 진행 중입니다...</p>
      </div>
      <BottomNav />
    </main>
  );
}
