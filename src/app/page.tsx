import { Client, Server } from '@/components';

export default async function Home() {
  return (
    <div className="flex flex-col gap-8 p-8">
      <Server />
      <Client />
    </div>
  );
}
