# motrix_sharpa_inhand policy

Place the exported ONNX policy here as `policy.onnx`.

The current bundle policy was added from the UniLab Sharpa in-hand Motrix export.

Current checked ONNX contract: `obs=156`, `action=22`. That matches the UniLab
`SharpaInhandRotation` flattened actor observation contract:
`3 * (22 normalized joint positions + 22 targets + 5 tactile values) + 9 critic info`.
The ONNX also contains `obs_normalizer`.

The policy must match this standalone runner's raw actor observation contract. This
ONNX already contains `obs_normalizer`, so no separate normalizer sidecar is needed
for the current file.
