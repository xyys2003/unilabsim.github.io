# motrix_go2_joystick_rough policy

This directory contains the exported Go2 rough PPO ONNX policy as `policy.onnx`.

Source:

```text
/home/ancx/桌面/Motphys/UniLab/logs/rsl_rl_ppo/Go2JoystickRough/2026-05-22_17-12-01_motrix/policy.onnx
```

This preset uses the current UniLab Go2 rough Motrix contract:

```text
[gyro*0.25, -gravity, command, joint_pos_delta, joint_vel*0.05, last_action]
```

The expected ONNX dimensions are:

```text
input obs: 45
output action: 12
```

Training summary:

- algo: `ppo`
- task: `Go2JoystickRough`
- sim backend: `motrix`
- completed iterations: `4999`
- total env steps: `491520000`
- final mean reward: `131.06908073425294`
- best mean reward: `153.44784545898438`
- effective seed: `1`
- config used `empirical_normalization=false`

The policy must match this standalone runner's raw actor observation contract. If the training run used observation normalization, export a policy with the normalizer baked in or extend the runner with a matching normalizer sidecar.
