# Molecule Studio

### Draw a molecule. Find its shapes. Explore what changes.

**[Open the live demo →](https://molecule-studio.onrender.com)**

An open-source molecular workbench that connects a 2D sketch to real calculations and interactive 3D results. No paid chemistry API or API key.

![Butane conformers ranked by calculated energy in Molecule Studio](docs/images/conformers.jpg)

**Try a question:** How many different shapes can butane adopt? Search its conformers, compare their energies, then refine a selected shape with GFN2-xTB.

- **Build** — draw structures or import SMILES, MOL/SDF and XYZ.
- **Calculate** — RDKit descriptors, MMFF94/UFF optimization and GFN2-xTB energies, charges and dipoles.
- **Compare** — inspect 3D conformers and rank calculated relative energies.
- **Keep your work** — export XYZ, SDF, JSON and CSV.

<details>
<summary><strong>Try it with butane in three steps</strong></summary>

1. Create a molecule from SMILES `CCCC` and select **Conformer search** with MMFF94.
2. Inspect the lowest-energy structure. Move the temperature slider from 298.15 K to 500 K and watch the weights change.
3. Choose **Export ranking** to save the temperature and weights as fractions in CSV.

The weights describe the sampled force-field energies only. [Read the assumptions](docs/METHODS.md#energy-weights).

</details>

### Run from source

With Python 3.12+ and Node.js 22+, from the project folder:

```bash
python3 launch.py
```

<details>
<summary><strong>How do I verify the calculations?</strong></summary>

Run `python examples/run_examples.py` with the workbench running. It checks water vibrations and charge balance, ethanol optimization and the ordering of butane conformers. [Example inputs and reference results](examples/README.md).

</details>

### Host your own free demo

[Deploy frontend + backend on Render](https://render.com/deploy?repo=https://github.com/sha786muhammed/molecule-studio) · [Setup & free-plan limits](docs/DEPLOYMENT.md)

One free service runs both. It sleeps when idle; demo workspaces are temporary. Deployment requires your Render sign-in.

Early research prototype. GFN2-xTB is semiempirical, not DFT; conformer sampling is bounded.

[Quick start](docs/QUICKSTART.md) · [Scientific examples](examples/README.md) · [Methods](docs/METHODS.md) · [Validation](docs/VALIDATION.md) · [Contribute](CONTRIBUTING.md) · [MIT](LICENSE)
