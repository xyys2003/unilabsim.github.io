# motrix_go1_joystick_flat_ppo policy

This directory contains the exported Go1 PPO ONNX policy as `policy.onnx`.

Source:

```text
/home/ancx/桌面/Motphys/UniLab/logs/rsl_rl_ppo/Go1JoystickFlat/2026-05-22_18-49-36_motrix/policy.onnx
```

Training summary:

- algo: `ppo`
- task: `Go1JoystickFlat`
- sim backend: `motrix`
- completed iterations: `4999`
- total env steps: `491520000`
- final mean reward: `51.576371879577636`
- best mean reward: `51.89896774291992`
- effective seed: `1`
- config used `empirical_normalization=true`

The policy must match this standalone runner's raw actor observation contract. If the training run used observation normalization, export a policy with the normalizer baked in or extend the runner with a matching normalizer sidecar.
