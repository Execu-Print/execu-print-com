{
	description = "Astro project development flake";

	inputs = {
		nixpkgs.url = "github:NixOS/nixpkgs/nixos-24.05";
		flake-utils.url = "github:numtide/flake-utils";
	};

	outputs = { self, nixpkgs, flake-utils, ... }:
		flake-utils.lib.eachDefaultSystem (system:
			let
				pkgs = import nixpkgs { inherit system; };
			in {
				devShells.default = pkgs.mkShell {
					buildInputs = [
						pkgs.nodejs_20
						pkgs.pnpm
						pkgs.git
					];
					shellHook = ''
						echo "\033[1;32mWelcome to the Astro dev shell!\033[0m"
						echo "Node: $(node --version) | pnpm: $(pnpm --version)"
					'';
				};
			}
		);
}
