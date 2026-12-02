import { Alert, Platform } from 'react-native';

// Alert.alert não funciona no navegador, então na web cai pro window.alert/confirm
export function avisar(titulo, mensagem) {
  if (Platform.OS === 'web') {
    window.alert(mensagem ? `${titulo}\n\n${mensagem}` : titulo);
    return;
  }
  Alert.alert(titulo, mensagem);
}

export function confirmar(titulo, mensagem, onConfirmar, textoBotao = 'Confirmar') {
  if (Platform.OS === 'web') {
    if (window.confirm(`${titulo}\n\n${mensagem}`)) onConfirmar();
    return;
  }
  Alert.alert(titulo, mensagem, [
    { text: 'Cancelar', style: 'cancel' },
    { text: textoBotao, style: 'destructive', onPress: onConfirmar },
  ]);
}
