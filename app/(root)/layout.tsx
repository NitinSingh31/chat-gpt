import { onBoard } from '@/features/auth/action/onboard';
import { ChatShell } from '@/features/conversation/components/chat-shell';
import { auth } from '@clerk/nextjs/server';
import { Suspense } from 'react';

/**
 * Authenticated app layout — protects routes, syncs user to DB, and wraps content in `ChatShell`.
 */
export default function RootGroupLayout({ children }: LayoutProps<'/'>) {
    return (
        <Suspense fallback={<div className="flex min-h-svh items-center justify-center">Loading your workspace…</div>}>
            <AuthenticatedWorkspace>{children}</AuthenticatedWorkspace>
        </Suspense>
    );
}

async function AuthenticatedWorkspace({ children }: { children: React.ReactNode }) {
    await auth.protect();
    await onBoard();

    return (
        <ChatShell>
            {children}
        </ChatShell>
    );
}
