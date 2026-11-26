import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Eye,
  Maximize2,
  Minimize2,
  RotateCcw,
  RotateCw,
  SlidersHorizontal,
} from 'lucide-react';
import type { Tool3DModelId } from '../data/catalog';
import { buildToolModel, TOOL_3D_CATALOG, type ToolHotspot } from '../three/toolModels';
import { SafeImage } from './SafeImage';

interface Product3DViewerProps {
  initialToolId?: Tool3DModelId;
  lockSelector?: boolean;
  heightClass?: string;
}

const DEFAULT_CAM_POS = new THREE.Vector3(0.4, 1.35, 4.7);
const DEFAULT_TARGET = new THREE.Vector3(0, 0, 0);
const _projVec = new THREE.Vector3();

function detectWebGLSupport(): { supported: boolean; isSoftwareGl: boolean } {
  if (typeof window === 'undefined') return { supported: false, isSoftwareGl: true };
  try {
    const canvas = document.createElement('canvas');
    const gl = (canvas.getContext('webgl2') || canvas.getContext('webgl')) as WebGLRenderingContext | null;
    if (!gl) return { supported: false, isSoftwareGl: true };
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return { supported: true, isSoftwareGl };
  } catch {
    return { supported: false, isSoftwareGl: true };
  }
}

export function Product3DViewer({
  initialToolId = 'micrometer',
  lockSelector = false,
  heightClass = 'h-[480px] sm:h-[540px] lg:h-[580px]',
}: Product3DViewerProps) {
  const [selectedTool, setSelectedTool] = useState<Tool3DModelId>(initialToolId);
  const [explodeAmount, setExplodeAmount] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);
  const [showHotspots, setShowHotspots] = useState(true);
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [webglLost, setWebglLost] = useState(false);
  const [projectedHotspots, setProjectedHotspots] = useState<
    Array<ToolHotspot & { x: number; y: number; visible: boolean }>
  >([]);

  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasMountRef = useRef<HTMLDivElement>(null);
  const explodeTargetRef = useRef(0);
  const explodeCurrentRef = useRef(0);
  const autoRotateRef = useRef(true);
  const showHotspotsRef = useRef(true);
  const resetCamFlagRef = useRef(false);
  const hotspotsRef = useRef<ToolHotspot[]>([]);
  const activeToolGroupRef = useRef<THREE.Group | null>(null);
  const requestRenderRef = useRef<() => void>(() => {});

  const [{ supported: webglSupported, isSoftwareGl }] = useState(() => detectWebGLSupport());
  const prefersReducedMotion =
    typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const activeMetadata = TOOL_3D_CATALOG.find((t) => t.id === selectedTool) || TOOL_3D_CATALOG[0];

  useEffect(() => {
    setSelectedTool(initialToolId);
  }, [initialToolId]);

  useEffect(() => {
    explodeTargetRef.current = explodeAmount;
    requestRenderRef.current();
  }, [explodeAmount]);

  useEffect(() => {
    autoRotateRef.current = autoRotate && !prefersReducedMotion && !isSoftwareGl;
    requestRenderRef.current();
  }, [autoRotate, prefersReducedMotion, isSoftwareGl]);

  useEffect(() => {
    showHotspotsRef.current = showHotspots;
    requestRenderRef.current();
  }, [showHotspots]);

  useEffect(() => {
    if (!webglSupported || webglLost) return;
    const mount = canvasMountRef.current;
    if (!mount) return;

    const width = mount.clientWidth || 800;
    const height = mount.clientHeight || 500;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x07192e);
    scene.fog = new THREE.FogExp2(0x07192e, 0.042);

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 60);
    camera.position.copy(DEFAULT_CAM_POS);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    mount.innerHTML = '';
    mount.appendChild(renderer.domElement);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglLost(true);
    };
    const onContextRestored = () => {
      setWebglLost(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    // Procedural Studio IBL
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // 3-Point Studio Lighting + Area Softboxes (GPU only)
    const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x0d2542, 0.65);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff7ed, 1.85);
    keyLight.position.set(4.5, 6.5, 5);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 20;
    keyLight.shadow.camera.left = -4;
    keyLight.shadow.camera.right = 4;
    keyLight.shadow.camera.top = 4;
    keyLight.shadow.camera.bottom = -4;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x3b9ce6, 1.15);
    rimLight.position.set(-4.5, 3.0, -4.5);
    scene.add(rimLight);

    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const softboxTop = new THREE.RectAreaLight(0xffffff, 2.4, 6, 3);
      softboxTop.position.set(0, 5.2, 2.2);
      softboxTop.lookAt(0, 0, 0);
      scene.add(softboxTop);
    }

    // Studio stage pedestal & radial contact shadow
    const stageGroup = new THREE.Group();
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 256;
    shadowCanvas.height = 256;
    const sCtx = shadowCanvas.getContext('2d')!;
    const grad = sCtx.createRadialGradient(128, 128, 12, 128, 128, 124);
    grad.addColorStop(0, 'rgba(0,0,0,0.52)');
    grad.addColorStop(0.6, 'rgba(0,0,0,0.18)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    sCtx.fillStyle = grad;
    sCtx.fillRect(0, 0, 256, 256);
    const shadowTex = new THREE.CanvasTexture(shadowCanvas);
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(5.5, 5.5),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -1.68;
    stageGroup.add(shadowPlane);

    const gridHelper = new THREE.GridHelper(14, 28, 0x0065b3, 0x102c4d);
    gridHelper.position.y = -1.7;
    stageGroup.add(gridHelper);
    scene.add(stageGroup);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minDistance = 2.4;
    controls.maxDistance = 8.5;
    controls.maxPolarAngle = Math.PI * 0.72;
    controls.target.copy(DEFAULT_TARGET);

    const toolContainer = new THREE.Group();
    scene.add(toolContainer);
    activeToolGroupRef.current = toolContainer;

    let currentDisposables: Array<{ dispose: () => void }> = [];

    const loadModel = (id: Tool3DModelId) => {
      toolContainer.clear();
      currentDisposables.forEach((d) => d.dispose());
      const built = buildToolModel(id, renderer.capabilities.getMaxAnisotropy());
      toolContainer.add(built.group);
      toolContainer.rotation.set(0, 0, 0);
      hotspotsRef.current = built.hotspots;
      currentDisposables = built.disposables;
      explodeCurrentRef.current = explodeTargetRef.current;
    };

    loadModel(selectedTool);

    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let disposed = false;
    let lastTime = performance.now();

    controls.addEventListener('start', () => {
      resetCamFlagRef.current = false;
    });
    controls.addEventListener('change', () => {
      requestRender();
    });

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl.fenceSync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function updateHotspotsProjection(w: number, h: number) {
      if (!showHotspotsRef.current) {
        setProjectedHotspots([]);
        return;
      }
      const next = hotspotsRef.current.map((spot) => {
        _projVec.copy(spot.position);
        toolContainer.localToWorld(_projVec);
        _projVec.project(camera);
        const visible = _projVec.z < 1 && _projVec.x > -0.95 && _projVec.x < 0.95 && _projVec.y > -0.9 && _projVec.y < 0.9;
        return {
          ...spot,
          x: ((_projVec.x + 1) / 2) * w,
          y: ((-_projVec.y + 1) / 2) * h,
          visible,
        };
      });
      setProjectedHotspots(next);
    }

    function requestRender() {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(() => {
        if (disposed) return;
        renderDirty = false;
        const now = performance.now();
        const delta = Math.min((now - lastTime) / 1000, 0.08);
        lastTime = now;

        // Smooth explode damping
        const expDiff = Math.abs(explodeTargetRef.current - explodeCurrentRef.current);
        if (expDiff > 0.001) {
          explodeCurrentRef.current = THREE.MathUtils.damp(
            explodeCurrentRef.current,
            explodeTargetRef.current,
            7,
            delta
          );
          toolContainer.traverse((obj) => {
            if (obj.userData.basePos && obj.userData.explodeOffset) {
              obj.position
                .copy(obj.userData.basePos)
                .addScaledVector(obj.userData.explodeOffset, explodeCurrentRef.current);
            }
          });
          renderDirty = true;
        }

        // Smooth camera reset damping
        if (resetCamFlagRef.current) {
          camera.position.lerp(DEFAULT_CAM_POS, 1 - Math.exp(-8 * delta));
          controls.target.lerp(DEFAULT_TARGET, 1 - Math.exp(-8 * delta));
          if (camera.position.distanceTo(DEFAULT_CAM_POS) < 0.02) {
            camera.position.copy(DEFAULT_CAM_POS);
            controls.target.copy(DEFAULT_TARGET);
            resetCamFlagRef.current = false;
          } else {
            renderDirty = true;
          }
        }

        // Gentle auto-rotation
        if (autoRotateRef.current) {
          toolContainer.rotation.y += delta * 0.35;
          renderDirty = true;
        }

        controls.update();
        renderer.render(scene, camera);

        const w = mount?.clientWidth || width;
        const h = mount?.clientHeight || height;
        updateHotspotsProjection(w, h);

        const done = () => {
          renderBusy = false;
          if (renderDirty && !disposed) requestRender();
        };
        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    }

    requestRenderRef.current = requestRender;

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }
    requestRender();

    const resizeObserver = new ResizeObserver(() => {
      if (!mount || disposed) return;
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      if (w <= 0 || h <= 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    });
    resizeObserver.observe(mount);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.dispose();
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      currentDisposables.forEach((d) => d.dispose());
      shadowTex.dispose();
      shadowPlane.geometry.dispose();
      (shadowPlane.material as THREE.Material).dispose();
      envTarget.dispose();
      renderer.dispose();
    };
  }, [selectedTool, webglSupported, webglLost, isSoftwareGl]);

  const handleResetCamera = () => {
    resetCamFlagRef.current = true;
    setExplodeAmount(0);
    if (activeToolGroupRef.current) {
      activeToolGroupRef.current.rotation.set(0, 0, 0);
    }
    requestRenderRef.current();
  };

  const handleToggleFullscreen = async () => {
    const el = wrapperRef.current;
    if (!el) return;
    try {
      if (!document.fullscreenElement) {
        await el.requestFullscreen();
        setIsFullscreen(true);
      } else {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch {
      setIsFullscreen((v) => !v);
    }
  };

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  if (!webglSupported || webglLost) {
    return (
      <div className="rounded-2xl border border-[#DCE5EF] bg-[#07192E] text-white overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 p-6 sm:p-8 bg-white">
            <SafeImage
              src={activeMetadata.referenceImage}
              alt={activeMetadata.title}
              className="w-full h-64 sm:h-80 object-contain"
            />
          </div>
          <div className="lg:col-span-6 p-6 sm:p-8 space-y-4">
            <p className="text-xs font-semibold tracking-wide text-[#F48221]">
              {activeMetadata.category} · Product Visual Preview
            </p>
            <h3 className="text-2xl font-bold tracking-tight text-white">{activeMetadata.title}</h3>
            <p className="text-sm text-slate-300 leading-relaxed">{activeMetadata.summary}</p>
            <p className="text-xs text-slate-400">
              Interactive 3D preview is unavailable on this browser/device configuration. Showing verified product photography.
            </p>
            <Link
              to={`/products/${activeMetadata.categorySlug}/${activeMetadata.productSlug}/`}
              className="btn-brand-primary px-4 py-2.5 text-sm"
            >
              <span>View Product Details</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={wrapperRef}
      className={`relative w-full ${isFullscreen ? 'h-screen rounded-none' : `${heightClass} rounded-2xl`} overflow-hidden border border-[#19426F] bg-[#07192E] select-none`}
    >
      {/* Dedicated WebGL Mount Container */}
      <div ref={canvasMountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Top-Left Minimal Semantic Info Overlay */}
      <div className="pointer-events-none absolute top-4 left-4 right-4 flex items-start justify-between gap-4 z-10">
        <div className="pointer-events-auto max-w-md rounded-xl bg-[#07192E]/92 border border-[#19426F] px-4 py-3 text-white">
          <div className="flex items-center gap-2 text-xs text-[#F48221] font-semibold">
            <span>{activeMetadata.category}</span>
            <span aria-hidden="true">·</span>
            <span>Illustrative 3D Model</span>
          </div>
          <h3 className="text-base sm:text-lg font-semibold tracking-tight text-white mt-0.5">
            {activeMetadata.title}
          </h3>
          <p className="text-xs text-slate-300 mt-1 line-clamp-2">{activeMetadata.summary}</p>
        </div>

        {/* Genuine Reference Photograph Thumbnail + Quick Link */}
        <div className="pointer-events-auto hidden md:flex items-center gap-3 rounded-xl bg-[#07192E]/92 border border-[#19426F] p-2.5 text-white">
          <div className="w-14 h-14 rounded-lg bg-white overflow-hidden shrink-0 border border-[#DCE5EF]">
            <SafeImage
              src={activeMetadata.referenceImage}
              alt={`${activeMetadata.title} reference photo`}
              className="w-full h-full object-contain p-1"
            />
          </div>
          <div className="pr-2 space-y-1">
            <p className="text-xs font-medium text-slate-300">Verified Photo</p>
            <Link
              to={`/products/${activeMetadata.categorySlug}/${activeMetadata.productSlug}/`}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#F48221] hover:text-white whitespace-nowrap transition-colors"
            >
              <span>Specs &amp; Quote</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Projected 3D Engineering Hotspot Labels */}
      {showHotspots && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden z-10">
          {projectedHotspots
            .filter((spot) => spot.visible)
            .map((spot) => (
              <div
                key={spot.id}
                style={{ transform: `translate(${spot.x}px, ${spot.y}px)` }}
                className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2"
              >
                <div className="flex items-center gap-1.5 rounded-md bg-[#07192E]/95 border border-[#0065B3]/70 px-2.5 py-1 text-[11px] text-white shadow-lg whitespace-nowrap">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F48221] shrink-0" />
                  <span className="font-medium">{spot.label}</span>
                </div>
              </div>
            ))}
        </div>
      )}

      {/* Collapsible Bottom Control Dock (Zero Viewport Occlusion) */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 w-[min(940px,95%)] flex flex-col items-center">
        <button
          type="button"
          onClick={() => setDockCollapsed((v) => !v)}
          className="mb-1.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-t-lg bg-[#0D2542]/95 border border-b-0 border-[#19426F] text-xs font-medium text-slate-200 hover:text-white transition-colors cursor-pointer"
        >
          <SlidersHorizontal className="w-3.5 h-3.5 text-[#F48221]" />
          <span>{dockCollapsed ? 'Show Controls' : 'Hide Controls'}</span>
          {dockCollapsed ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>

        {!dockCollapsed && (
          <div className="w-full rounded-xl bg-[#07192E]/95 border border-[#19426F] px-3.5 py-3 text-white shadow-2xl space-y-2.5">
            {!lockSelector && (
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                {TOOL_3D_CATALOG.map((tool) => (
                  <button
                    key={tool.id}
                    type="button"
                    onClick={() => {
                      setSelectedTool(tool.id);
                      setExplodeAmount(0);
                    }}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      selectedTool === tool.id
                        ? 'bg-[#0065B3] text-white shadow-sm'
                        : 'bg-[#0D2542] text-slate-200 hover:text-white hover:bg-[#133359]'
                    }`}
                  >
                    {tool.title}
                  </button>
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-[#163A63]">
              <div className="flex items-center gap-3 min-w-[190px]">
                <label htmlFor="explode-slider" className="text-xs font-medium text-slate-200 whitespace-nowrap">
                  Exploded View
                </label>
                <input
                  id="explode-slider"
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={explodeAmount}
                  onChange={(e) => setExplodeAmount(parseFloat(e.target.value))}
                  className="w-28 sm:w-36 accent-[#0065B3] cursor-pointer"
                />
                <span className="text-xs font-mono tabular-nums text-slate-300 w-9">
                  {Math.round(explodeAmount * 100)}%
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setAutoRotate((v) => !v)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                    autoRotate
                      ? 'bg-[#0065B3]/25 border-[#0065B3] text-white'
                      : 'bg-[#0D2542] border-[#19426F] text-slate-300 hover:text-white'
                  }`}
                >
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>Auto-Rotate</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowHotspots((v) => !v)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                    showHotspots
                      ? 'bg-[#0065B3]/25 border-[#0065B3] text-white'
                      : 'bg-[#0D2542] border-[#19426F] text-slate-300 hover:text-white'
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Labels</span>
                </button>

                <button
                  type="button"
                  onClick={handleResetCamera}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg bg-[#0D2542] border border-[#19426F] text-slate-300 hover:text-white hover:border-[#0065B3] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset View</span>
                </button>

                <button
                  type="button"
                  onClick={handleToggleFullscreen}
                  aria-label={isFullscreen ? 'Exit fullscreen 3D view' : 'Enter fullscreen 3D view'}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg bg-[#0D2542] border border-[#19426F] text-slate-300 hover:text-white hover:border-[#0065B3] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            <p className="text-[11px] text-slate-400 leading-tight">
              Drag to rotate, scroll to zoom. Interactive 3D models are illustrative engineering representations paired with Sunrise Enterprises product photography.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
