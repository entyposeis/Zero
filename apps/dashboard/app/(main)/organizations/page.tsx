'use client';

import { Suspense } from 'react';
import { useOrganizations } from '@/hooks/use-organizations';
import { OrganizationsList } from './components/organizations-list';

const ComponentSkeleton = () => (
	<div className="space-y-4">
		<div className="h-32 w-full animate-pulse rounded bg-muted" />
		<div className="h-24 w-full animate-pulse rounded bg-muted" />
	</div>
);

export default function Organizations2Page() {
	const { organizations, activeOrganization, isLoading } = useOrganizations();

	return (
		<Suspense fallback={<ComponentSkeleton />}>
			<OrganizationsList
				activeOrganization={activeOrganization}
				isLoading={isLoading}
				organizations={organizations}
			/>
		</Suspense>
	);
}
