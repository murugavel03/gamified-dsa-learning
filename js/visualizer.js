// visualizer.js — Canvas 2D visualizations for DSA Quest
window.DSAQuest = window.DSAQuest || {};

DSAQuest.visualizer = {
  _canvas: null,
  _ctx: null,
  _animating: false,
  _animationId: null,
  _container: null,

  // Theme colors (dark RPG palette)
  COLORS: {
    bg: '#0d1117',
    node: '#1e3a5f',
    nodeStroke: '#4fc3f7',
    nodeText: '#ffffff',
    highlight: '#ffd700',
    compare: '#ff6b6b',
    sorted: '#4ade80',
    pointer: '#e94560',
    edge: '#4a5568',
    edgeActive: '#ffd700',
  },

  // ─── INIT / CLEAR / DESTROY ───────────────────────────────────────

  init(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    this._container = container;

    // Remove any previous canvas
    const old = container.querySelector('canvas');
    if (old) old.remove();

    const canvas = document.createElement('canvas');
    canvas.width = container.clientWidth || 600;
    canvas.height = Math.min(300, container.clientHeight || 300);
    canvas.style.display = 'block';
    canvas.style.borderRadius = '8px';
    container.appendChild(canvas);

    this._canvas = canvas;
    this._ctx = canvas.getContext('2d');
    this._ctx.textAlign = 'center';
    this._ctx.textBaseline = 'middle';
    this.clear();
  },

  clear() {
    if (!this._ctx) return;
    const { width, height } = this._canvas;
    this._ctx.fillStyle = this.COLORS.bg;
    this._ctx.fillRect(0, 0, width, height);
  },

  destroy() {
    this._stopAnimation();
    if (this._canvas && this._container) {
      this._container.removeChild(this._canvas);
    }
    this._canvas = null;
    this._ctx = null;
    this._container = null;
  },

  // ─── DATA STRUCTURE DRAWINGS ──────────────────────────────────────

  drawArray(arr, highlights, labels) {
    if (!this._ctx) return;
    highlights = highlights || {};
    labels = labels || {};
    this.clear();

    const ctx = this._ctx;
    const W = this._canvas.width;
    const H = this._canvas.height;

    if (!arr || arr.length === 0) {
      ctx.fillStyle = '#8899aa';
      ctx.font = '16px monospace';
      ctx.fillText('[ empty array ]', W / 2, H / 2);
      return;
    }

    const maxCellW = 60;
    const cellH = 50;
    const gap = 4;
    const totalMax = arr.length * (maxCellW + gap) - gap;
    const scale = totalMax > W - 40 ? (W - 40) / totalMax : 1;
    const cellW = maxCellW * scale;
    const totalW = arr.length * (cellW + gap * scale) - gap * scale;
    const startX = (W - totalW) / 2;
    const startY = (H - cellH) / 2;
    const r = 6 * scale;

    for (let i = 0; i < arr.length; i++) {
      const x = startX + i * (cellW + gap * scale);
      const fill = highlights[i] || this.COLORS.node;
      this._drawRoundedRect(x, startY, cellW, cellH, r, fill, this.COLORS.nodeStroke);

      // Value
      ctx.fillStyle = this.COLORS.nodeText;
      ctx.font = `bold ${Math.max(10, 16 * scale)}px monospace`;
      ctx.fillText(String(arr[i]), x + cellW / 2, startY + cellH / 2);

      // Index below
      ctx.fillStyle = '#8899aa';
      ctx.font = `${Math.max(8, 12 * scale)}px monospace`;
      ctx.fillText(String(i), x + cellW / 2, startY + cellH + 14 * scale);

      // Label above
      if (labels[i]) {
        ctx.fillStyle = this.COLORS.highlight;
        ctx.font = `bold ${Math.max(8, 12 * scale)}px monospace`;
        ctx.fillText(labels[i], x + cellW / 2, startY - 14 * scale);
      }
    }
  },

  drawLinkedList(values) {
    if (!this._ctx) return;
    this.clear();
    const ctx = this._ctx;
    const W = this._canvas.width;
    const H = this._canvas.height;

    if (!values || values.length === 0) {
      ctx.fillStyle = '#8899aa';
      ctx.font = '16px monospace';
      ctx.fillText('null', W / 2, H / 2);
      return;
    }

    const radius = 25;
    const arrowLen = 40;
    const nodeSpacing = radius * 2 + arrowLen;
    const nodesPerRow = Math.max(1, Math.floor((W - 60) / nodeSpacing));
    const rows = Math.ceil(values.length / nodesPerRow);
    const rowH = 80;
    const baseY = (H - rows * rowH) / 2 + radius + 15;

    for (let i = 0; i < values.length; i++) {
      const row = Math.floor(i / nodesPerRow);
      const col = i % nodesPerRow;
      const countInRow = Math.min(nodesPerRow, values.length - row * nodesPerRow);
      const rowW = countInRow * nodeSpacing - arrowLen;
      const offsetX = (W - rowW) / 2;
      const cx = offsetX + col * nodeSpacing;
      const cy = baseY + row * rowH;

      // HEAD label on first node
      if (i === 0) {
        ctx.fillStyle = this.COLORS.highlight;
        ctx.font = 'bold 12px monospace';
        ctx.fillText('HEAD', cx, cy - radius - 10);
      }

      // Node circle
      this._drawCircle(cx, cy, radius, this.COLORS.node, this.COLORS.nodeStroke, String(values[i]));

      // Arrow to next or null box
      if (i < values.length - 1) {
        const nextRow = Math.floor((i + 1) / nodesPerRow);
        if (nextRow === row) {
          // Horizontal arrow
          this._drawArrow(cx + radius, cy, cx + nodeSpacing - radius, cy, this.COLORS.edge);
        } else {
          // Wrap: draw down-and-left arrow indicator
          const nextCountInRow = Math.min(nodesPerRow, values.length - nextRow * nodesPerRow);
          const nextRowW = nextCountInRow * nodeSpacing - arrowLen;
          const nextOffX = (W - nextRowW) / 2;
          ctx.strokeStyle = this.COLORS.edge;
          ctx.lineWidth = 2;
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.moveTo(cx + radius, cy);
          ctx.lineTo(cx + radius + 15, cy);
          ctx.lineTo(cx + radius + 15, cy + rowH / 2);
          ctx.lineTo(nextOffX - 15, cy + rowH / 2);
          ctx.lineTo(nextOffX - 15, baseY + nextRow * rowH);
          ctx.lineTo(nextOffX - radius, baseY + nextRow * rowH);
          ctx.stroke();
          ctx.setLineDash([]);
          // Arrowhead
          const ax = nextOffX - radius;
          const ay = baseY + nextRow * rowH;
          ctx.fillStyle = this.COLORS.edge;
          ctx.beginPath();
          ctx.moveTo(ax, ay);
          ctx.lineTo(ax - 8, ay - 5);
          ctx.lineTo(ax - 8, ay + 5);
          ctx.closePath();
          ctx.fill();
        }
      } else {
        // Null box after last node
        const nx = cx + radius + 20;
        const ny = cy;
        this._drawArrow(cx + radius, cy, nx - 10, cy, this.COLORS.edge);
        ctx.fillStyle = '#1a1a2e';
        ctx.strokeStyle = this.COLORS.edge;
        ctx.lineWidth = 1.5;
        ctx.fillRect(nx - 10, ny - 12, 40, 24);
        ctx.strokeRect(nx - 10, ny - 12, 40, 24);
        ctx.fillStyle = '#8899aa';
        ctx.font = '12px monospace';
        ctx.fillText('null', nx + 10, ny);
      }
    }
  },

  drawStack(values) {
    if (!this._ctx) return;
    this.clear();
    const ctx = this._ctx;
    const W = this._canvas.width;
    const H = this._canvas.height;

    if (!values || values.length === 0) {
      ctx.fillStyle = '#8899aa';
      ctx.font = '16px monospace';
      ctx.fillText('[ empty stack ]', W / 2, H / 2);
      return;
    }

    const cellW = 100;
    const cellH = 40;
    const gap = 4;
    const totalH = values.length * (cellH + gap) - gap;
    const maxH = H - 40;
    const scale = totalH > maxH ? maxH / totalH : 1;
    const ch = cellH * scale;
    const g = gap * scale;
    const startX = (W - cellW) / 2;
    // Stack drawn top-down: last element of array is TOP (drawn at top)
    const startY = (H - values.length * (ch + g) + g) / 2;

    for (let i = values.length - 1; i >= 0; i--) {
      const visualRow = values.length - 1 - i; // 0 = top of canvas
      const y = startY + visualRow * (ch + g);
      this._drawRoundedRect(startX, y, cellW, ch, 6, this.COLORS.node, this.COLORS.nodeStroke);

      ctx.fillStyle = this.COLORS.nodeText;
      ctx.font = `bold ${Math.max(10, 16 * scale)}px monospace`;
      ctx.fillText(String(values[i]), W / 2, y + ch / 2);
    }

    // TOP label
    const topY = startY + 0 * (ch + g);
    ctx.fillStyle = this.COLORS.pointer;
    ctx.font = 'bold 12px monospace';
    ctx.fillText('TOP →', startX - 40, topY + ch / 2);

    // BOTTOM label
    const botY = startY + (values.length - 1) * (ch + g);
    ctx.fillStyle = '#8899aa';
    ctx.font = 'bold 12px monospace';
    ctx.fillText('BOTTOM', startX + cellW / 2, botY + ch + 16);
  },

  drawQueue(values) {
    if (!this._ctx) return;
    this.clear();
    const ctx = this._ctx;
    const W = this._canvas.width;
    const H = this._canvas.height;

    if (!values || values.length === 0) {
      ctx.fillStyle = '#8899aa';
      ctx.font = '16px monospace';
      ctx.fillText('[ empty queue ]', W / 2, H / 2);
      return;
    }

    const maxCellW = 60;
    const cellH = 50;
    const gap = 4;
    const totalMax = values.length * (maxCellW + gap) - gap;
    const usable = W - 120; // room for FRONT / REAR labels
    const scale = totalMax > usable ? usable / totalMax : 1;
    const cellW = maxCellW * scale;
    const totalW = values.length * (cellW + gap * scale) - gap * scale;
    const startX = (W - totalW) / 2;
    const startY = (H - cellH) / 2;

    for (let i = 0; i < values.length; i++) {
      const x = startX + i * (cellW + gap * scale);
      this._drawRoundedRect(x, startY, cellW, cellH, 6 * scale, this.COLORS.node, this.COLORS.nodeStroke);

      ctx.fillStyle = this.COLORS.nodeText;
      ctx.font = `bold ${Math.max(10, 16 * scale)}px monospace`;
      ctx.fillText(String(values[i]), x + cellW / 2, startY + cellH / 2);
    }

    // FRONT label
    ctx.fillStyle = this.COLORS.pointer;
    ctx.font = 'bold 12px monospace';
    const firstX = startX;
    ctx.fillText('FRONT →', firstX - 10, startY + cellH / 2);
    ctx.textAlign = 'center'; // reset

    // REAR label
    const lastX = startX + (values.length - 1) * (cellW + gap * scale) + cellW;
    ctx.fillStyle = this.COLORS.highlight;
    ctx.font = 'bold 12px monospace';
    ctx.textAlign = 'left';
    ctx.fillText('← REAR', lastX + 10, startY + cellH / 2);
    ctx.textAlign = 'center';

    // Direction arrows below
    ctx.fillStyle = '#8899aa';
    ctx.font = '11px monospace';
    ctx.fillText('⟵ dequeue          enqueue ⟶', W / 2, startY + cellH + 24);
  },

  drawTree(root) {
    if (!this._ctx) return;
    this.clear();
    const ctx = this._ctx;
    const W = this._canvas.width;
    const H = this._canvas.height;

    if (!root) {
      ctx.fillStyle = '#8899aa';
      ctx.font = '16px monospace';
      ctx.fillText('[ empty tree ]', W / 2, H / 2);
      return;
    }

    // Calculate tree depth
    const depth = (n) => n ? 1 + Math.max(depth(n.left), depth(n.right)) : 0;
    const d = depth(root);
    const nodeR = 22;
    const levelH = Math.min(70, (H - 40) / d);

    // Position nodes recursively
    const positions = [];
    const position = (node, level, left, right) => {
      if (!node) return;
      const x = (left + right) / 2;
      const y = 30 + level * levelH;
      positions.push({ node, x, y, level });
      position(node.left, level + 1, left, x);
      position(node.right, level + 1, x, right);
    };
    position(root, 0, 40, W - 40);

    // Draw edges first
    const drawEdges = (node, level, left, right) => {
      if (!node) return;
      const px = (left + right) / 2;
      const py = 30 + level * levelH;
      if (node.left) {
        const cx = (left + px) / 2;
        const cy = 30 + (level + 1) * levelH;
        ctx.strokeStyle = this.COLORS.edge;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(px, py + nodeR);
        ctx.lineTo(cx, cy - nodeR);
        ctx.stroke();
        drawEdges(node.left, level + 1, left, px);
      }
      if (node.right) {
        const cx = (px + right) / 2;
        const cy = 30 + (level + 1) * levelH;
        ctx.strokeStyle = this.COLORS.edge;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(px, py + nodeR);
        ctx.lineTo(cx, cy - nodeR);
        ctx.stroke();
        drawEdges(node.right, level + 1, px, right);
      }
    };
    drawEdges(root, 0, 40, W - 40);

    // Draw nodes on top of edges
    for (const p of positions) {
      this._drawCircle(p.x, p.y, nodeR, this.COLORS.node, this.COLORS.nodeStroke, String(p.node.value));
    }
  },

  drawHashTable(buckets) {
    if (!this._ctx) return;
    this.clear();
    const ctx = this._ctx;
    const W = this._canvas.width;
    const H = this._canvas.height;

    if (!buckets || buckets.length === 0) {
      ctx.fillStyle = '#8899aa';
      ctx.font = '16px monospace';
      ctx.fillText('[ empty hash table ]', W / 2, H / 2);
      return;
    }

    const rowH = Math.min(36, (H - 20) / buckets.length);
    const idxBoxW = 40;
    const chainNodeR = 14;
    const chainGap = 50;
    const startX = 60;
    const startY = (H - buckets.length * rowH) / 2;

    for (let i = 0; i < buckets.length; i++) {
      const y = startY + i * rowH;

      // Index box
      this._drawRoundedRect(startX - idxBoxW - 5, y, idxBoxW, rowH - 4, 4, this.COLORS.node, this.COLORS.nodeStroke);
      ctx.fillStyle = this.COLORS.nodeText;
      ctx.font = 'bold 13px monospace';
      ctx.fillText(String(i), startX - idxBoxW - 5 + idxBoxW / 2, y + (rowH - 4) / 2);

      const bucket = buckets[i];
      if (!bucket || bucket.length === 0) {
        ctx.fillStyle = '#5a6577';
        ctx.font = '12px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('empty', startX + 10, y + (rowH - 4) / 2);
        ctx.textAlign = 'center';
      } else {
        for (let j = 0; j < bucket.length; j++) {
          const cx = startX + 25 + j * chainGap;
          const cy = y + (rowH - 4) / 2;
          this._drawCircle(cx, cy, chainNodeR, this.COLORS.node, this.COLORS.nodeStroke, String(bucket[j]));

          // Arrow to next
          if (j < bucket.length - 1) {
            this._drawArrow(cx + chainNodeR, cy, cx + chainGap - chainNodeR, cy, this.COLORS.edge);
          }
        }
      }
    }
  },

  drawGraph(nodes, edges) {
    if (!this._ctx) return;
    this.clear();
    const ctx = this._ctx;
    const W = this._canvas.width;
    const H = this._canvas.height;

    if (!nodes || nodes.length === 0) {
      ctx.fillStyle = '#8899aa';
      ctx.font = '16px monospace';
      ctx.fillText('[ empty graph ]', W / 2, H / 2);
      return;
    }

    const radius = 24;
    const cxCenter = W / 2;
    const cyCenter = H / 2;
    const orbitR = Math.min(W, H) / 2 - 50;

    // Position nodes in a circle layout
    const posMap = {};
    nodes.forEach((n, i) => {
      const angle = (2 * Math.PI * i) / nodes.length - Math.PI / 2;
      posMap[n.id] = {
        x: cxCenter + orbitR * Math.cos(angle),
        y: cyCenter + orbitR * Math.sin(angle),
      };
    });

    // Draw edges
    if (edges) {
      for (const e of edges) {
        const from = posMap[e.from];
        const to = posMap[e.to];
        if (!from || !to) continue;

        ctx.strokeStyle = this.COLORS.edge;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(from.x, from.y);
        ctx.lineTo(to.x, to.y);
        ctx.stroke();

        // Weight label at midpoint
        if (e.weight !== undefined && e.weight !== null) {
          const mx = (from.x + to.x) / 2;
          const my = (from.y + to.y) / 2;
          ctx.fillStyle = this.COLORS.bg;
          ctx.fillRect(mx - 12, my - 10, 24, 20);
          ctx.fillStyle = this.COLORS.highlight;
          ctx.font = 'bold 12px monospace';
          ctx.fillText(String(e.weight), mx, my);
        }
      }
    }

    // Draw nodes on top
    for (const n of nodes) {
      const p = posMap[n.id];
      this._drawCircle(p.x, p.y, radius, this.COLORS.node, this.COLORS.nodeStroke, String(n.label || n.id));
    }
  },

  // ─── ANIMATIONS ───────────────────────────────────────────────────

  async animateBubbleSort(arr) {
    if (!this._ctx || !arr || arr.length === 0) return arr ? [...arr] : [];
    this._stopAnimation();
    this._animating = true;

    const a = [...arr];
    const n = a.length;
    const ctx = this._ctx;
    const W = this._canvas.width;

    for (let pass = 0; pass < n - 1 && this._animating; pass++) {
      for (let j = 0; j < n - 1 - pass && this._animating; j++) {
        // Highlight comparing pair
        const hl = {};
        for (let s = n - pass; s < n; s++) hl[s] = this.COLORS.sorted;
        hl[j] = this.COLORS.compare;
        hl[j + 1] = this.COLORS.compare;

        const labels = { [j]: 'j', [j + 1]: 'j+1' };
        this.drawArray(a, hl, labels);

        // Info text
        ctx.fillStyle = this.COLORS.nodeText;
        ctx.font = '14px monospace';
        ctx.fillText(`Pass ${pass + 1}  —  Comparing ${a[j]} and ${a[j + 1]}`, W / 2, 18);

        await this._sleep(500);
        if (!this._animating) break;

        if (a[j] > a[j + 1]) {
          // Swap
          [a[j], a[j + 1]] = [a[j + 1], a[j]];
          hl[j] = this.COLORS.highlight;
          hl[j + 1] = this.COLORS.highlight;
          this.drawArray(a, hl, labels);
          ctx.fillStyle = this.COLORS.nodeText;
          ctx.font = '14px monospace';
          ctx.fillText(`Pass ${pass + 1}  —  Swapped!`, W / 2, 18);
          await this._sleep(300);
        }
      }
    }

    // Final: all sorted
    if (this._animating) {
      const hl = {};
      for (let i = 0; i < n; i++) hl[i] = this.COLORS.sorted;
      this.drawArray(a, hl, {});
      ctx.fillStyle = this.COLORS.nodeText;
      ctx.font = 'bold 14px monospace';
      ctx.fillText('✅  Sorted!', W / 2, 18);
    }

    this._animating = false;
    return a;
  },

  async animateMergeSort(arr) {
    if (!this._ctx || !arr || arr.length === 0) return arr ? [...arr] : [];
    this._stopAnimation();
    this._animating = true;

    const a = [...arr];
    const ctx = this._ctx;
    const W = this._canvas.width;
    const self = this;

    // Keep a flat working array and animate in-place for visual clarity
    const working = [...a];

    async function mergeSort(lo, hi) {
      if (lo >= hi || !self._animating) return;
      const mid = Math.floor((lo + hi) / 2);

      // Show split
      const hlSplit = {};
      for (let i = lo; i <= mid; i++) hlSplit[i] = '#5b8def';
      for (let i = mid + 1; i <= hi; i++) hlSplit[i] = '#e08e45';
      self.drawArray(working, hlSplit, { [lo]: 'lo', [mid]: 'mid', [hi]: 'hi' });
      ctx.fillStyle = self.COLORS.nodeText;
      ctx.font = '14px monospace';
      ctx.fillText(`Splitting [${lo}..${hi}]`, W / 2, 18);
      await self._sleep(400);
      if (!self._animating) return;

      await mergeSort(lo, mid);
      await mergeSort(mid + 1, hi);
      if (!self._animating) return;

      // Merge step
      const left = working.slice(lo, mid + 1);
      const right = working.slice(mid + 1, hi + 1);
      let i = 0, j = 0, k = lo;

      while (i < left.length && j < right.length && self._animating) {
        const hl = {};
        for (let x = lo; x <= hi; x++) hl[x] = '#3a506b';
        hl[k] = self.COLORS.highlight;
        if (left[i] <= right[j]) {
          working[k++] = left[i++];
        } else {
          working[k++] = right[j++];
        }
        self.drawArray(working, hl, {});
        ctx.fillStyle = self.COLORS.nodeText;
        ctx.font = '14px monospace';
        ctx.fillText(`Merging [${lo}..${hi}]`, W / 2, 18);
        await self._sleep(350);
      }
      while (i < left.length && self._animating) {
        working[k++] = left[i++];
      }
      while (j < right.length && self._animating) {
        working[k++] = right[j++];
      }

      // Show merged section
      if (self._animating) {
        const hl2 = {};
        for (let x = lo; x <= hi; x++) hl2[x] = self.COLORS.sorted;
        self.drawArray(working, hl2, {});
        ctx.fillStyle = self.COLORS.nodeText;
        ctx.font = '14px monospace';
        ctx.fillText(`Merged [${lo}..${hi}]`, W / 2, 18);
        await self._sleep(400);
      }
    }

    await mergeSort(0, a.length - 1);

    // Final state
    if (this._animating) {
      const hl = {};
      for (let i = 0; i < working.length; i++) hl[i] = this.COLORS.sorted;
      this.drawArray(working, hl, {});
      ctx.fillStyle = this.COLORS.nodeText;
      ctx.font = 'bold 14px monospace';
      ctx.fillText('✅  Sorted!', W / 2, 18);
    }

    this._animating = false;
    return working;
  },

  async animateBinarySearch(arr, target) {
    if (!this._ctx || !arr || arr.length === 0) return -1;
    this._stopAnimation();
    this._animating = true;

    const ctx = this._ctx;
    const W = this._canvas.width;
    let low = 0;
    let high = arr.length - 1;
    let result = -1;

    while (low <= high && this._animating) {
      const mid = Math.floor((low + high) / 2);

      const hl = {};
      const labels = {};
      // Dim out-of-range
      for (let i = 0; i < arr.length; i++) {
        if (i < low || i > high) hl[i] = '#1a1a2e';
      }
      hl[mid] = this.COLORS.highlight;
      labels[low] = 'low';
      labels[mid] = 'mid';
      labels[high] = 'high';

      this.drawArray(arr, hl, labels);
      ctx.fillStyle = this.COLORS.nodeText;
      ctx.font = '14px monospace';
      ctx.fillText(`low=${low}  mid=${mid}  high=${high}  |  target=${target}  mid_val=${arr[mid]}`, W / 2, 18);

      await this._sleep(800);
      if (!this._animating) break;

      if (arr[mid] === target) {
        // Found
        hl[mid] = this.COLORS.highlight;
        this.drawArray(arr, hl, labels);
        ctx.fillStyle = this.COLORS.sorted;
        ctx.font = 'bold 14px monospace';
        ctx.fillText(`✅  Found ${target} at index ${mid}!`, W / 2, 18);
        result = mid;
        break;
      } else if (arr[mid] < target) {
        low = mid + 1;
      } else {
        high = mid - 1;
      }
    }

    if (result === -1 && this._animating) {
      this.drawArray(arr, {}, {});
      ctx.fillStyle = this.COLORS.compare;
      ctx.font = 'bold 14px monospace';
      ctx.fillText(`❌  ${target} not found`, W / 2, 18);
    }

    this._animating = false;
    return result;
  },

  async animateLinearSearch(arr, target) {
    if (!this._ctx || !arr || arr.length === 0) return -1;
    this._stopAnimation();
    this._animating = true;

    const ctx = this._ctx;
    const W = this._canvas.width;
    let result = -1;

    for (let i = 0; i < arr.length && this._animating; i++) {
      const hl = {};
      // Dim previously checked
      for (let j = 0; j < i; j++) hl[j] = '#1a1a2e';
      hl[i] = this.COLORS.compare;

      this.drawArray(arr, hl, { [i]: '→' });
      ctx.fillStyle = this.COLORS.nodeText;
      ctx.font = '14px monospace';
      ctx.fillText(`Checking index ${i}: ${arr[i]} === ${target} ?`, W / 2, 18);

      await this._sleep(400);
      if (!this._animating) break;

      if (arr[i] === target) {
        hl[i] = this.COLORS.highlight;
        this.drawArray(arr, hl, { [i]: '★' });
        ctx.fillStyle = this.COLORS.sorted;
        ctx.font = 'bold 14px monospace';
        ctx.fillText(`✅  Found ${target} at index ${i}!`, W / 2, 18);
        result = i;
        break;
      }
    }

    if (result === -1 && this._animating) {
      const hl = {};
      for (let j = 0; j < arr.length; j++) hl[j] = '#1a1a2e';
      this.drawArray(arr, hl, {});
      ctx.fillStyle = this.COLORS.compare;
      ctx.font = 'bold 14px monospace';
      ctx.fillText(`❌  ${target} not found`, W / 2, 18);
    }

    this._animating = false;
    return result;
  },

  // ─── HELPERS ──────────────────────────────────────────────────────

  _drawRoundedRect(x, y, w, h, r, fill, stroke) {
    const ctx = this._ctx;
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  },

  _drawArrow(fromX, fromY, toX, toY, color) {
    const ctx = this._ctx;
    const headLen = 10;
    const angle = Math.atan2(toY - fromY, toX - fromX);

    ctx.strokeStyle = color || this.COLORS.edge;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(fromX, fromY);
    ctx.lineTo(toX, toY);
    ctx.stroke();

    // Arrowhead
    ctx.fillStyle = color || this.COLORS.edge;
    ctx.beginPath();
    ctx.moveTo(toX, toY);
    ctx.lineTo(toX - headLen * Math.cos(angle - Math.PI / 6), toY - headLen * Math.sin(angle - Math.PI / 6));
    ctx.lineTo(toX - headLen * Math.cos(angle + Math.PI / 6), toY - headLen * Math.sin(angle + Math.PI / 6));
    ctx.closePath();
    ctx.fill();
  },

  _drawCircle(x, y, radius, fill, stroke, text) {
    const ctx = this._ctx;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    if (text !== undefined && text !== null) {
      ctx.fillStyle = this.COLORS.nodeText;
      const fontSize = Math.min(16, radius * 0.9);
      ctx.font = `bold ${fontSize}px monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, x, y);
    }
  },

  _sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  },

  _stopAnimation() {
    this._animating = false;
    if (this._animationId) {
      cancelAnimationFrame(this._animationId);
      this._animationId = null;
    }
  },
};
