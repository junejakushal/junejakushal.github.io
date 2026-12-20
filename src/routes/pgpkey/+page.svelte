<script lang="ts">
	const publicKey = `-----BEGIN PGP PUBLIC KEY BLOCK-----

mDMEayfRxxYJKwYBBAHaRw8BAQdAiVfUe3nya7+go9IqUyr2ZRyxfIrcIAEvCr9F
uttwh9O0J0t1c2hhbCBKdW5lamEgPGIyNTA3OUBhc3RyYS54bHJpLmFjLmluPoiv
BBMWCgBXFiEEnB2s+lvnpYOPIdvXfffiWUmtW4EFAmsn0ccbFIAAAAAABAAObWFu
dTIsMi41KzEuMTIsMCwzAhsDBQsJCAcCAiICBhUKCQgLAgQWAgMBAh4HAheAAAoJ
EH334llJrVuBBm4A/A3H3HnSxAj/l5bsMloi+yim0oQD5D0oDdBnMmVPbUt8AP99
lxeUUD434TzCfLTBpR1OqVIRBOBCooKV+VN9y4oNBbg4BGsn0ccSCisGAQQBl1UB
BQEBB0C9stczxfmagcdqEbEfTbVulXjlvV4DSfQ8aE3A9rvbWgMBCAeIlAQYFgoA
PBYhBJwdrPpb56WDjyHb13334llJrVuBBQJrJ9HHGxSAAAAAAAQADm1hbnUyLDIu
NSsxLjEyLDAsMwIbDAAKCRB99+JZSa1bgUhzAQCBA3h5ZmFdsl0liUa5jRuipKHY
h8xL+Ta9vwt48HXHQwEAt8iG5M3GDao5u3kHZOy2Pbbgqddqd3pDv8Xwfuj2vgQ=
=SRUc
-----END PGP PUBLIC KEY BLOCK-----`;

	const fingerprint = '9C1D ACFA 5BE7 A583 8F21  DBD7 7DF7 E259 49AD 5B81';
	const fingerprintCompact = '9C1DACFA5BE7A5838F21DBD77DF7E25949AD5B81';

	let copied = $state(false);

	async function copyKey() {
		try {
			await navigator.clipboard.writeText(publicKey);
			copied = true;
			setTimeout(() => {
				copied = false;
			}, 2000);
		} catch {
			copied = false;
		}
	}
</script>

<svelte:head>
	<title>Kushal | PGP Public Key</title>
</svelte:head>

<section class="space-y-8">
	<div class="space-y-1">
		<h1 class="text-2xl font-semibold tracking-tight">PGP Public Key</h1>
		<p class="text-gray-500 text-sm">Kushal Juneja &lt;b25079@astra.xlri.ac.in&gt;</p>
	</div>

	<div class="space-y-2 text-sm text-gray-700">
		<div class="flex flex-col sm:flex-row sm:gap-3">
			<span class="text-gray-400 sm:w-24 shrink-0">Fingerprint</span>
			<span class="font-mono text-xs sm:text-[13px] text-gray-800 break-all">{fingerprint}</span>
		</div>
		<div class="flex flex-col sm:flex-row sm:gap-3">
			<span class="text-gray-400 sm:w-24 shrink-0">Key Type</span>
			<span>Ed25519 (Sign/Certify) · Cv25519 (Encrypt)</span>
		</div>
		<div class="flex flex-col sm:flex-row sm:gap-3">
			<span class="text-gray-400 sm:w-24 shrink-0">Download</span>
			<a href="/pgp.asc" download="kushal-juneja-pgp.asc" class="text-gray-700 underline underline-offset-4 decoration-gray-300 hover:text-gray-900 hover:decoration-gray-500 transition-colors">
				pgp.asc
			</a>
		</div>
	</div>

	<div class="space-y-2">
		<div class="flex items-center justify-between">
			<h2 class="text-xs font-semibold tracking-widest uppercase text-gray-400">Public Key Block</h2>
			<button
				type="button"
				onclick={copyKey}
				class="text-xs text-gray-500 hover:text-gray-900 transition-colors cursor-pointer"
			>
				{copied ? 'Copied' : 'Copy'}
			</button>
		</div>
		<pre class="bg-gray-50 border border-gray-100 rounded-md p-4 text-xs font-mono text-gray-800 overflow-x-auto leading-relaxed select-all">{publicKey}</pre>
	</div>

	<div class="space-y-2">
		<h2 class="text-xs font-semibold tracking-widest uppercase text-gray-400">Import via CLI</h2>
		<pre class="bg-gray-50 border border-gray-100 rounded-md p-4 text-xs font-mono text-gray-700 overflow-x-auto leading-relaxed">curl -s https://junejakushal.github.io/pgp.asc | gpg --import

# or from a keyserver:
gpg --recv-keys {fingerprintCompact}</pre>
	</div>

	<div class="pt-2">
		<a href="/" class="text-sm text-gray-500 hover:text-gray-900 transition-colors">
			&larr; Back to About
		</a>
	</div>
</section>
