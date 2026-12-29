import torch,soundfile as sf,time,sys,numpy as np
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(4)
m=Qwen3TTSModel.from_pretrained("QwenVD",device_map="cpu",dtype=torch.float32)
T="¿Sabías que una sola palabra puede arreglar una gráfica? Quédate, y te lo muestro en menos de un minuto."
V=[("joven","Hombre mexicano de 25 años, voz masculina natural, de tono medio-grave, cercana y entusiasta, como un creador de YouTube que platica con un amigo. Acento mexicano, ritmo ágil, entonación expresiva."),
("una-joven","Mujer mexicana de 24 años, voz femenina cálida, natural y segura, con una sonrisa al hablar, como una creadora de YouTube. Acento mexicano, ritmo ágil, entonación expresiva."),
("senor","Hombre mexicano de 65 años, voz grave, cálida y un poco rasposa, como un abuelo que cuenta una historia. Acento mexicano, ritmo pausado, muy expresivo.")]
for n,d in V:
    torch.manual_seed(7); t=time.time(); w,sr=m.generate_voice_design(text=T,language="Spanish",instruct=d)
    sf.write(f"voces/q-{n}.wav",w[0],sr); print("OK",n,round(len(w[0])/sr,1),"s en",round(time.time()-t),flush=True)
