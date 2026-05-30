# motrix_allegro_inhand policy

This directory contains the exported Allegro in-hand ONNX policy as `policy.onnx`.

Source:

```text
/home/ancx/桌面/Motphys/UniLab/logs/rsl_rl_ppo/AllegroInhandRotation/2026-05-22_21-27-17_motrix/policy.onnx
```

Training summary:

- algo: `ppo`
- task: `AllegroInhandRotation`
- sim backend: `motrix`
- completed iterations: `4999`
- total env steps: `245760000`
- final mean reward: `5.146504001617432`
- best mean reward: `5.331755638122559`
- effective seed: `1`
- config used `empirical_normalization=false`
- actor/critic config used `obs_normalization=true`

The policy must match this standalone runner's raw actor observation contract. If the training run used observation normalization, export a policy with the normalizer baked in or extend the runner with a matching normalizer sidecar.
