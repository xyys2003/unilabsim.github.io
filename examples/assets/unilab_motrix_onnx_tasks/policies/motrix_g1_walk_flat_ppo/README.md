# motrix_g1_walk_flat_ppo policy

This directory contains `policy.onnx` from:

```text
UniLab/logs/rsl_rl_ppo/G1WalkFlat/2026-05-22_19-42-40_motrix/policy.onnx
```

Training summary:

- Algorithm: PPO
- Backend: Motrix
- Env steps: `245760000`
- Final mean reward: `110.3651`
- Best mean reward: `112.6281`
- `empirical_normalization=true`

The standalone runner uses the matching G1 walk contract: obs dim `98`, action dim `29`, `action_scale=0.5`, `gait_frequency=1.5`, `sim_dt=0.006666666666666667`, and `ctrl_dt=0.02`.
