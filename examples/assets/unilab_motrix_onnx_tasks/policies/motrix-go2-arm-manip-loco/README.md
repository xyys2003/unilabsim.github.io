# motrix-go2-arm-manip-loco policy

Policy file: `policy.onnx`

Source:

```text
UniLab/logs/rsl_rl_ppo/Go2ArmManipLoco/2026-05-21_17-21-22_motrix/policy.onnx
```

Training summary:

- Algorithm: PPO
- Task: `Go2ArmManipLoco`
- Backend: Motrix
- Environment steps: `491520000`
- Final mean reward: `46.1501`
- Best mean reward: `60.6494`
- `empirical_normalization=true`
- ONNX contract: observation dim `76`, action dim `18`

The standalone preset is `motrix_go2_arm_manip_loco`. Its scene includes a
dynamic ground payload box and a two-actuator physical gripper. The runner
scripts the high-level demonstration phases: approach the box, close the
fingers around it through contact, lift, walk forward briefly, lower, and open
the fingers to place it back on the floor. The policy still supplies the
18-dim locomotion/manipulation action at each control step; gripper open/close
targets are scripted outside the ONNX contract.
