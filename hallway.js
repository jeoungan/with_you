/* One fixed hallway, viewed at two eye heights. All dimensions are in metres.
   The closed bedroom door has no animated parts or light from the other side. */
window.drawHallway = (() => {
  const W = 1280, H = 720, FOCAL = 800;
  const PALETTE = {
    wall: '#d9d3c3', side: '#c8cbbb', floor: '#b9b7a0',
    ceiling: '#e0ddcc', trim: '#a3a48e', ink: '#7b7e6c',
    door: '#c6bfab', frame: '#a7a590', bag: '#87957c'
  };

  function drawHallway(ctx, { seated = false, look = null } = {}) {
    const eye = seated ? 0.78 : 1.55;
    // These offsets move the whole view; no individual object is stretched.
    const offset = look === 'hall' ? [72, 0]
      : look === 'bag' ? [28, -32]
      : look === 'door' ? [-24, 10] : [0, 0];
    const project = ([x, y, z]) => [
      640 + x * FOCAL / z + offset[0],
      220 - (y - eye) * FOCAL / z + offset[1]
    ];
    const normalized = point => {
      const [x, y] = project(point);
      return [x / W, y / H];
    };
    const shape = points => {
      ctx.beginPath();
      points.forEach((point, i) => {
        const [x, y] = project(point);
        i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      });
      ctx.closePath();
    };
    const poly = (points, fill, stroke = null, width = 1.7) => {
      shape(points);
      if (fill) { ctx.fillStyle = fill; ctx.fill(); }
      if (stroke) {
        ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke();
      }
    };
    const line = (points, color = PALETTE.ink, width = 1.5) => {
      ctx.beginPath();
      points.forEach((point, i) => {
        const [x, y] = project(point);
        i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      });
      ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke();
    };
    const wallRect = (x, y, width, height, z) => [
      [x, y, z], [x + width, y, z],
      [x + width, y + height, z], [x, y + height, z]
    ];
    const sideRect = (x, near, far, height, base = 0) => [
      [x, base, near], [x, base, far],
      [x, base + height, far], [x, base + height, near]
    ];
    const frontEllipse = (x, y, z, rx, ry, fill, stroke) => {
      const points = Array.from({ length: 32 }, (_, i) => {
        const angle = i * Math.PI / 16;
        return [x + Math.cos(angle) * rx, y + Math.sin(angle) * ry, z];
      });
      poly(points, fill, stroke);
    };
    const left = -1.3, back = 3.2, near = 0.48, right = 4.2, height = 2.65;
    const floor = [[left, 0, near], [right, 0, near], [right, 0, back], [left, 0, back]];

    ctx.save();
    ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip();
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.fillStyle = PALETTE.wall; ctx.fillRect(0, 0, W, H);

    poly([[left, height, near], [right, height, near], [right, height, back], [left, height, back]], PALETTE.ceiling);
    poly(wallRect(left, 0, right - left, height, back), PALETTE.wall);
    poly(sideRect(left, near, back, height), PALETTE.side);
    poly(floor, PALETTE.floor);

    // Every plank ends on the same ground plane in both camera positions.
    ctx.save(); shape(floor); ctx.clip();
    const plankWidth = 0.34;
    for (let i = -5; i < 14; i++) {
      const x = i * plankWidth;
      if (i % 3 === 0) poly([[x, 0, near], [x + plankWidth, 0, near], [x + plankWidth, 0, back], [x, 0, back]], '#c7c2a824');
      line([[x, 0.001, near], [x, 0.001, back]], '#969c832e', 1.3);
      for (let j = 0; j < 4; j++) {
        const z = 0.68 + j * 0.78 + (i % 2 ? 0.28 : 0);
        if (z < back) line([[x, 0.001, z], [x + plankWidth, 0.001, z]], '#858e7435', 1);
      }
    }
    // Warm reflected light comes from the living-room direction on the left.
    const floorLight = ctx.createLinearGradient(50, 400, 1070, 650);
    floorLight.addColorStop(0, '#f4ebc540');
    floorLight.addColorStop(1, '#f4ebc500');
    ctx.fillStyle = floorLight; ctx.fillRect(0, 0, W, H);
    ctx.restore();

    // Skirting and wall junctions share the very same projected coordinates.
    poly(wallRect(left, 0, right - left, 0.065, back - 0.014), PALETTE.trim);
    poly(sideRect(left + 0.014, near, back, 0.065), '#a1aa93');
    line([[left, 0, back], [left, height, back]], '#8d927c', 1.8);
    line([[left, height, near], [left, height, back], [right, height, back]], '#a4a891', 1.2);

    // Open passage toward the living room, without people or identifying decor.
    // It is on the left wall, not on the bedroom-door plane.
    const passage = sideRect(left + 0.02, 1.78, 2.84, 2.23);
    poly(passage, '#dedec5', '#96a18a', 2);
    ctx.save(); shape(passage); ctx.clip();
    poly(sideRect(-1.85, 0.7, 3.9, height), '#d6d8bc');
    poly([[-2.8, 0, 0.7], [left, 0, 0.7], [left, 0, 3.9], [-2.8, 0, 3.9]], '#c6c9ae');
    line([[-1.85, 0.06, 0.7], [-1.85, 0.06, 3.9]], '#aeb69c', 3);
    const passageLight = ctx.createLinearGradient(0, 0, 400, 0);
    passageLight.addColorStop(0, '#f5eccf68');
    passageLight.addColorStop(1, '#f5eccf08');
    ctx.fillStyle = passageLight; ctx.fillRect(0, 0, W, H);
    ctx.restore();
    poly(sideRect(left + 0.031, 1.75, 1.80, 2.25), '#a8b09a', '#8e9983', 1.5);
    poly(sideRect(left + 0.031, 2.82, 2.87, 2.25), '#a8b09a', '#8e9983', 1.5);
    poly(sideRect(left + 0.031, 1.75, 2.87, 0.047, 2.22), '#c5cbb3', '#a4ac94', 1.2);

    // A flush, closed door. There is deliberately no bright gap underneath.
    poly(wallRect(-0.17, 0, 1.83, 2.3, 3.182), PALETTE.frame, '#838974', 2.1);
    poly(wallRect(-0.118, 0.022, 1.722, 2.226, 3.17), '#b3b09b', '#d5cdb645', 1.4);
    poly(wallRect(-0.078, 0.029, 1.643, 2.179, 3.152), PALETTE.door, '#858873', 1.8);
    poly(wallRect(0.035, 1.165, 1.413, 0.901, 3.149), '#c5bea9', '#a6a48e', 1.25);
    poly(wallRect(0.035, 0.163, 1.413, 0.871, 3.149), '#c4bea8', '#a6a48e', 1.25);
    line([[0.06, 2.046, 3.145], [1.43, 2.046, 3.145]], '#ddd4ba75', 1);
    line([[0.06, 1.012, 3.145], [1.43, 1.012, 3.145]], '#ded5ba70', 1);

    // Sparse fixed wood grain. All grain marks are world-space, not animation.
    let grainSeed = 7631;
    const random = () => { grainSeed = grainSeed * 16807 % 2147483647; return grainSeed / 2147483647; };
    for (let i = 0; i < 42; i++) {
      const x = 0.065 + random() * 1.35, y = 0.195 + random() * 1.795;
      const length = Math.min(0.08 + random() * 0.15, 2.04 - y);
      line([[x, y, 3.143], [x + 0.002, y + length * 0.45, 3.143], [x, y + length, 3.143]], '#777d6410', 0.8);
    }
    frontEllipse(1.425, 1.06, 3.135, 0.024, 0.044, '#90967d', '#7d876f');
    line([[1.432, 1.066, 3.126], [1.294, 1.066, 3.126]], '#68765f', 6);
    line([[1.416, 1.077, 3.122], [1.30, 1.077, 3.122]], '#aeb39a', 1.3);

    if (seated) {
      // The bag rests on the floor; it is not present until the player sits.
      const shadow = Array.from({ length: 40 }, (_, i) => {
        const angle = i * Math.PI / 20;
        return [-0.73 + Math.cos(angle) * 0.43, 0.003, 2.16 + Math.sin(angle) * 0.19];
      });
      poly(shadow, '#59684923');
      poly([[-1.012, 0.031, 2.105], [-0.405, 0.031, 2.105], [-0.438, 0.401, 2.245], [-0.951, 0.423, 2.245]], PALETTE.bag, '#6c7c62', 2.4);
      poly([[-0.405, 0.031, 2.105], [-0.365, 0.034, 2.275], [-0.414, 0.398, 2.395], [-0.438, 0.401, 2.245]], '#7d8d72', '#6b7b62', 1.4);
      line([[-0.866, 0.408, 2.246], [-0.854, 0.548, 2.253], [-0.585, 0.551, 2.253], [-0.548, 0.408, 2.246]], '#667a5e', 5.2);
      line([[-0.944, 0.308, 2.195], [-0.445, 0.294, 2.195]], '#c3cfb2', 2.2);
      line([[-0.938, 0.177, 2.15], [-0.451, 0.169, 2.15]], '#5e76573b', 1.1);
      line([[-0.408, 0.331, 2.25], [-0.214, 0.1, 2.085], [-0.302, 0.013, 1.975], [-0.397, 0.062, 2.061]], '#738369', 6);
      line([[-0.989, 0.035, 2.103], [-0.428, 0.035, 2.103]], '#b6c1a459', 1.1);
    }

    // Fixed paper grain is generated from the same seed on every render.
    let paperSeed = 9349;
    for (let i = 0; i < 1450; i++) {
      paperSeed = paperSeed * 16807 % 2147483647; const x = paperSeed % W;
      paperSeed = paperSeed * 16807 % 2147483647; const y = paperSeed % H;
      ctx.fillStyle = i % 3 ? '#faf6dc12' : '#65745109';
      ctx.fillRect(x, y, 1 + i % 2, 1);
    }
    ctx.restore();

    return {
      hotspots: {
        door: normalized([0.74, 1.025, 3.14]),
        bag: normalized([-0.72, 0.27, 2.19]),
        hall: normalized([-1.268, 0.9, 2.56])
      },
      cameraHeight: eye,
      // Useful for verifying that ground and door features use one projection.
      landmarks: {
        floorCorner: normalized([left, 0, back]),
        doorHandle: normalized([1.425, 1.06, 3.135])
      }
    };
  }
  return drawHallway;
})();
