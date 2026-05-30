# motrix_go2w_rough_tiles policy

This directory contains the exported ONNX policy as `policy.onnx`.

Source:

```text
UniLab/logs/rsl_rl_ppo/Go2WJoystickRough/2026-05-25_17-18-16_motrix/policy.onnx
```

This export uses the UniLab Go2W rough PPO contract: ONNX input dim 53,
action dim 16, `action_scale=0.5`, `wheel_action_scale=10.0`,
`clip_actions=100.0`, `sim_dt=0.005`, and `ctrl_dt=0.02`.

It has been smoke tested with:

```bash
uv run python examples/unilab_motrix_onnx_tasks/run.py --preset motrix_go2w_rough_tiles --headless --steps 1
```
